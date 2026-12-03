import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const preprintsRouter = t.router({
  getPreprints: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPreprints: t.procedure
    .input(
      type({
        'attributes?': type({
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the preprint was created, as an iso8601 formatted timestamp.',
          ),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
          ),
          'date_published?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the preprint was published, as an iso8601 formatted timestamp.',
          ),
          'doi?': type('string').describe(
            'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
          ),
          'is_preprint_orphan?': type('boolean').describe(
            "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
          ),
          'license_record?': type('string').describe(
            'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
          ),
          'subjects?': type('string[]').describe(
            'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
          ),
        }).describe('The properties of the preprint entity.'),
        'id?': type('string').describe('The identifier of the preprint entity.'),
        'links?': type({
          'doi?': type('string.url').describe(
            'The URL representation of the DOI entered by the user for the preprint manuscript.',
          ),
          'html?': type('string.url').describe(
            'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
          ),
          'preprint_doi?': type('string.url').describe(
            'The URL representation of the OSF assigned DOI for the preprint.',
          ),
          'self?': type('string.url').describe('A link to the detail page for the preprint.'),
        }).describe('URLs to alternative representations of the preprint entity.'),
        relationships: type({
          'bibliographic_contributors?': type('string').describe(
            'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
          ),
          'citation?': type('string').describe('A relationship to the citation of the preprint.'),
          'identifiers?': type('string').describe(
            'A relationship to the identifiers associated with the preprint.',
          ),
          'license?': type('string').describe(
            'A relationship to the license that has been applied to the preprint.',
          ),
          node: type('string').describe(
            'A relationship to the node that was created for the preprint, or from which the preprint was created.',
          ),
          primary_file: type('string').describe(
            "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
          ),
          provider: type('string').describe(
            'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the preprint entity.',
        ),
        type: type('string').describe('The type identifier of the preprint entity (`preprints`).'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintId: t.procedure.input(type({ preprint_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPreprintsPreprintId: t.procedure
    .input(type({ preprint_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdBibliographicContributors: t.procedure
    .input(type({ preprint_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdCitation: t.procedure.input(type({ preprint_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPreprintsPreprintIdCitationStyleId: t.procedure
    .input(type({ style_id: 'string', preprint_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintsPreprintIdContributors: t.procedure
    .input(type({ preprint_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPreprintsPreprintIdContributors: t.procedure
    .input(
      type({
        preprint_id: 'string',
        'attributes?': type({
          'bibliographic?': type('boolean').describe(
            'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
          ),
          'index?': type('number.integer').describe(
            "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
          ),
          'permission?': type("'read' | 'write' | 'admin'").describe(
            "The permission level of the contributor. The default value is 'write'.",
          ),
          'unregistered_contributor?': type('string').describe(
            'The assigned name of the contributor if the contributor has not yet claimed their account.',
          ),
        }).describe('The properties of the contributor entity.'),
        'id?': type('string').describe(
          'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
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
  getPreprintsPreprintIdContributorsUserId: t.procedure
    .input(type({ preprint_id: 'string', user_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
