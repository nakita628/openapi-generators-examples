import { t, type UnwrapSchema } from 'elysia'

export const PreprintsModel = {
  preprints_createBody: t.Object(
    {
      attributes: t.Optional(
        t.Object(
          {
            date_created: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_published: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            doi: t.Optional(
              t.String({
                description:
                  'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                readOnly: false,
              }),
            ),
            is_preprint_orphan: t.ReadonlyOptional(
              t.Boolean({
                description:
                  "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                readOnly: true,
              }),
            ),
            license_record: t.Optional(
              t.String({
                description:
                  'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                readOnly: false,
              }),
            ),
            subjects: t.Optional(
              t.Array(t.String(), {
                description:
                  'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                readOnly: false,
              }),
            ),
          },
          {
            title: 'Attributes',
            description: 'The properties of the preprint entity.',
            readOnly: false,
          },
        ),
      ),
      id: t.ReadonlyOptional(
        t.String({ description: 'The identifier of the preprint entity.', readOnly: true }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            doi: t.ReadonlyOptional(
              t.String({
                description:
                  'The URL representation of the DOI entered by the user for the preprint manuscript.',
                readOnly: true,
              }),
            ),
            html: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
            ),
            preprint_doi: t.ReadonlyOptional(
              t.String({
                description: 'The URL representation of the OSF assigned DOI for the preprint.',
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the detail page for the preprint.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the preprint entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Object(
        {
          bibliographic_contributors: t.Optional(
            t.String({
              description:
                'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
              readOnly: false,
            }),
          ),
          citation: t.ReadonlyOptional(
            t.String({
              description: 'A relationship to the citation of the preprint.',
              readOnly: true,
            }),
          ),
          identifiers: t.ReadonlyOptional(
            t.String({
              description: 'A relationship to the identifiers associated with the preprint.',
              readOnly: true,
            }),
          ),
          license: t.Optional(
            t.String({
              description: 'A relationship to the license that has been applied to the preprint.',
              readOnly: false,
            }),
          ),
          node: t.String({
            description:
              'A relationship to the node that was created for the preprint, or from which the preprint was created.',
            readOnly: false,
          }),
          primary_file: t.String({
            description:
              "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
            readOnly: false,
          }),
          provider: t.String({
            description:
              'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
            readOnly: false,
          }),
        },
        {
          title: 'Relationships',
          description:
            'URLs to other entities or entity collections that have a relationship to the preprint entity.',
          readOnly: false,
        },
      ),
      type: t.String({
        description: 'The type identifier of the preprint entity (`preprints`).',
        readOnly: false,
      }),
    },
    {
      example: {
        data: {
          attributes: {},
          relationships: {
            node: { data: { id: '{node_id}', type: 'nodes' } },
            primary_file: { data: { id: '{primary_file_id}', type: 'primary_files' } },
            provider: { data: { id: '{preprint_provider_id}', type: 'providers' } },
          },
        },
      },
      title: 'Preprint',
    },
  ),
  preprints_readParams: t.Object({ preprint_id: t.String() }),
  preprints_partial_updateParams: t.Object({ preprint_id: t.String() }),
  preprints_partial_updateBody: t.Object(
    {},
    {
      example: {
        data: {
          attributes: { doi: '{doi}' },
          id: '{preprint_id}',
          relationships: { primary_file: { data: { id: '{file_id}', type: 'primary_files' } } },
        },
      },
    },
  ),
  preprints_bibliographic_contributors_listParams: t.Object({ preprint_id: t.String() }),
  preprints_citation_listParams: t.Object({ preprint_id: t.String() }),
  preprints_citation_readParams: t.Object({ style_id: t.String(), preprint_id: t.String() }),
  preprints_contributors_listParams: t.Object({ preprint_id: t.String() }),
  preprints_contributors_createParams: t.Object({ preprint_id: t.String() }),
  preprints_contributors_createBody: t.Object(
    {
      attributes: t.Optional(
        t.Object(
          {
            bibliographic: t.Optional(
              t.Boolean({
                description:
                  'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                readOnly: false,
              }),
            ),
            index: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                readOnly: false,
              }),
            ),
            permission: t.Optional(
              t.UnionEnum(['read', 'write', 'admin'], {
                description:
                  "The permission level of the contributor. The default value is 'write'.",
                readOnly: false,
                default: undefined,
              }),
            ),
            unregistered_contributor: t.ReadonlyOptional(
              t.String({
                description:
                  'The assigned name of the contributor if the contributor has not yet claimed their account.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Attributes',
            description: 'The properties of the contributor entity.',
            readOnly: false,
          },
        ),
      ),
      id: t.ReadonlyOptional(
        t.String({
          description:
            'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
          readOnly: true,
        }),
      ),
      links: t.ReadonlyOptional(
        t.Object(
          {
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the the canonical API endpoint for the contributor.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the contributor entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Readonly(
        t.Object(
          {
            node: t.Readonly(
              t.String({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: true,
              }),
            ),
            user: t.String({
              description:
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              readOnly: false,
            }),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: true,
          },
        ),
      ),
      type: t.Readonly(
        t.String({
          description: 'The type identifier of the contributor entity (`contributors`).',
          readOnly: true,
        }),
      ),
    },
    { title: 'Contributor' },
  ),
  preprints_contributor_readParams: t.Object({ preprint_id: t.String(), user_id: t.String() }),
} as const

export type PreprintsModel = {
  [k in keyof typeof PreprintsModel]: UnwrapSchema<(typeof PreprintsModel)[k]>
}
