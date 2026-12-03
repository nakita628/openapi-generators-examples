import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const draftRegistrationsRouter = t.router({
  getDraftRegistrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDraftRegistrations: t.procedure
    .input(
      type({
        attributes: type({
          'category?': type('string').describe('The category of the Draft Registration.'),
          'current_user_permissions?': type('string[]').describe(
            'The current users permission level for the Draft Registration.',
          ),
          'datetime_initiated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
          ),
          'datetime_updated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the Draft Registration.'),
          'has_project?': type('boolean').describe(
            'This indicates whether a Draft Registration was branched from a project.',
          ),
          'node_license?': type({
            'copyright_holders?': type(
              type('string').describe('A copyright holders for the license.'),
            )
              .array()
              .describe('A list of names of copyright holders for the license.'),
            'year?': type('number.integer').describe('The year the copyright was made.'),
          }),
          'registration_metadata?': type({}).describe(
            'This is a legacy format for `registration_responses`.',
          ),
          'registration_responses?': type({}).describe(
            'A dictionary of question IDs and responses from the registration schema.',
          ),
          'tags?': type('string[]').describe('The searchable tags of the Draft Registration.'),
          'title?': type('string').describe('The title of the Draft Registration.'),
        }).describe('The properties of the Draft Registration entity.'),
        id: type('string').describe('The unique identifier of the draft registration entity.'),
        links: type({
          html: type('string.url').describe("A link to the draft registration's page on the OSF."),
        }).describe('URLs to alternative representations of the draft registration entity.'),
        relationships: type({
          'branched_from?': type('string').describe(
            'A link to the node that this draft registration was created from.',
          ),
          'initiator?': type('string').describe(
            'A link to the user who initiated the draft registration.',
          ),
          'registration_schema?': type('string').describe(
            'A link to the detailed registration schema that this draft conforms to.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
        ),
        type: type('string').describe(
          'The type identifier of the draft registration entity (`draft_registrations`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftRegistrationsDraftId: t.procedure.input(type({ draft_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteDraftRegistrationsDraftId: t.procedure.input(type({ draft_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDraftRegistrationsDraftId: t.procedure
    .input(type({ draft_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftRegistrationsDraftIdContributors: t.procedure
    .input(type({ draft_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDraftRegistrationsDraftIdContributors: t.procedure
    .input(
      type({
        draft_id: 'string',
        'attributes?': type({
          'bibliographic?': type('boolean').describe(
            'Whether or not the contributor will be included in citations for the node. The default value is true.',
          ),
          'index?': type('number.integer').describe(
            'The position of this contributor in the list of project contributors and in project citations.',
          ),
          'permission?': type("'read' | 'write' | 'admin'").describe(
            "The permission level of the contributor. The default value is 'write'.",
          ),
          'unregistered_contributor?': type('string').describe(
            'The assigned name of the contributor if the contributor has not yet claimed their account.',
          ),
        }).describe('The properties of the contributor entity.'),
        'id?': type('string').describe(
          'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
        ),
        'links?': type({
          'self?': type('string.url').describe(
            'A link to the the canonical API endpoint for the contributor.',
          ),
        }).describe('URLs to alternative representations of the contributor entity.'),
        relationships: type({
          node: type('string').describe(
            'A relationship to the node that was created for the preprint, or from which the preprint was created.',
          ),
          user: type('string').describe(
            "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the contributor entity.',
        ),
        type: type('string').describe(
          'The type identifier of the contributor entity (`contributors`).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftRegistrationsDraftIdContributorsUserId: t.procedure
    .input(type({ draft_id: 'string', user_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftRegistrationsDraftIdInstitutions: t.procedure
    .input(type({ draft_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDraftRegistrationsDraftIdSubjects: t.procedure
    .input(type({ draft_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
