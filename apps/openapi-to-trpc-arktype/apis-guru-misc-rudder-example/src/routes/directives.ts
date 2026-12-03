import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DirectiveNewSchema, DirectiveSchema } from '../components'

const t = initTRPC.create()

export const directivesRouter = t.router({
  getDirectives: t.procedure
    .output(
      type({
        action: type("'listDirectives'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDirectives: t.procedure
    .input(DirectiveNewSchema)
    .output(
      type({
        action: type("'createDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDirectivesDirectiveId: t.procedure
    .input(type({ directiveId: 'string.uuid' }))
    .output(
      type({
        action: type("'directiveDetails'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveId: t.procedure
    .input(
      type({
        directiveId: 'string.uuid',
        'displayName?': type('string').describe('Human readable name of the directive'),
        'enabled?': type('boolean').describe('Is the directive enabled'),
        'id?': type('string.uuid').describe('Directive id'),
        'longDescription?': type('string').describe(
          'Description of the technique (rendered as markdown)',
        ),
        'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
        'policyMode?': type("'enforce' | 'audit'").describe('Policy mode of the directive'),
        'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
          'Directive priority. `0` has highest priority.',
        ),
        'shortDescription?': type('string').describe('One line directive description'),
        'system?': type('boolean').describe('If true it is an internal Rudder directive'),
        'tags?': type(
          type({ 'name?': type('string').describe('Value of the `name` key') }),
        ).array(),
        'techniqueName?': type('string').describe('Directive id'),
        'techniqueVersion?': type('string').describe('Directive id'),
      }),
    )
    .output(
      type({
        action: type("'updateDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDirectivesDirectiveId: t.procedure
    .input(type({ directiveId: 'string.uuid' }))
    .output(
      type({
        action: type("'deleteDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDirectivesDirectiveIdCheck: t.procedure
    .input(
      type({
        directiveId: 'string.uuid',
        'displayName?': type('string').describe('Human readable name of the directive'),
        'enabled?': type('boolean').describe('Is the directive enabled'),
        'id?': type('string.uuid').describe('Directive id'),
        'longDescription?': type('string').describe(
          'Description of the technique (rendered as markdown)',
        ),
        'parameters?': type({}).describe('Directive parameters (depends on the source technique)'),
        'policyMode?': type("'enforce' | 'audit'").describe('Policy mode of the directive'),
        'priority?': type('number.integer >= 0 & number.integer <= 10').describe(
          'Directive priority. `0` has highest priority.',
        ),
        'shortDescription?': type('string').describe('One line directive description'),
        'system?': type('boolean').describe('If true it is an internal Rudder directive'),
        'tags?': type(
          type({ 'name?': type('string').describe('Value of the `name` key') }),
        ).array(),
        'techniqueName?': type('string').describe('Directive id'),
        'techniqueVersion?': type('string').describe('Directive id'),
      }),
    )
    .output(
      type({
        action: type("'checkDirective'").describe('The id of the action'),
        data: type({ directives: type(DirectiveSchema).array() }),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
