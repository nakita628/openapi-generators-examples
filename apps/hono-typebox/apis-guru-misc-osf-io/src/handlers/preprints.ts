import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const preprintsHandler = new Hono()
  .get('/preprints/', (c) => { throw new Error('Not implemented') })
  .post(
    '/preprints/',
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Optional(
            Type.Object(
              {
                date_created: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The time at which the preprint was created, as an iso8601 formatted timestamp.',
                    readOnly: true,
                  }),
                ),
                date_modified: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The time at which the preprint was last modified, as an iso8601 formatted timestamp.',
                    readOnly: true,
                  }),
                ),
                date_published: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The time at which the preprint was published, as an iso8601 formatted timestamp.',
                    readOnly: true,
                  }),
                ),
                doi: Type.Optional(
                  Type.String({
                    description:
                      'The DOI of the associated journal article, as entered by the user, if the preprint is published.',
                    readOnly: false,
                  }),
                ),
                is_preprint_orphan: Type.Optional(
                  Type.Boolean({
                    description:
                      "Whether or not the preprint is orphaned. A preprint can be orphaned if it's primary file was removed from the preprint node. This field may be deprecated in future versions.",
                    readOnly: true,
                  }),
                ),
                license_record: Type.Optional(
                  Type.String({
                    description:
                      'The metadata (copyright year and holder) associated with a license, required for certain licenses.',
                    readOnly: false,
                  }),
                ),
                subjects: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'A nested array structure that describe subjects related to the preprint, in the BePress taxonomy. Each dictionary contains the text and ID of a subject.',
                    readOnly: false,
                  }),
                ),
              },
              { description: 'The properties of the preprint entity.', readOnly: false },
            ),
          ),
          id: Type.Optional(
            Type.String({ description: 'The identifier of the preprint entity.', readOnly: true }),
          ),
          links: Type.Optional(
            Type.Object(
              {
                doi: Type.Optional(
                  Type.String({
                    description:
                      'The URL representation of the DOI entered by the user for the preprint manuscript.',
                    readOnly: true,
                  }),
                ),
                html: Type.Optional(
                  Type.String({
                    description:
                      'A link to the project on the OSF that was created for the preprint, or from which the preprint was created.',
                    readOnly: true,
                  }),
                ),
                preprint_doi: Type.Optional(
                  Type.String({
                    description: 'The URL representation of the OSF assigned DOI for the preprint.',
                    readOnly: true,
                  }),
                ),
                self: Type.Optional(
                  Type.String({
                    description: 'A link to the detail page for the preprint.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description: 'URLs to alternative representations of the preprint entity.',
                readOnly: true,
              },
            ),
          ),
          relationships: Type.Object(
            {
              bibliographic_contributors: Type.Optional(
                Type.String({
                  description:
                    'A relationship to the bibliographic contributors that are listed as contributing to this preprint.',
                  readOnly: false,
                }),
              ),
              citation: Type.Optional(
                Type.String({
                  description: 'A relationship to the citation of the preprint.',
                  readOnly: true,
                }),
              ),
              identifiers: Type.Optional(
                Type.String({
                  description: 'A relationship to the identifiers associated with the preprint.',
                  readOnly: true,
                }),
              ),
              license: Type.Optional(
                Type.String({
                  description:
                    'A relationship to the license that has been applied to the preprint.',
                  readOnly: false,
                }),
              ),
              node: Type.String({
                description:
                  'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                readOnly: false,
              }),
              primary_file: Type.String({
                description:
                  "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                readOnly: false,
              }),
              provider: Type.String({
                description:
                  'A relationship to the preprint provider under which the preprint was created (OSF, socarxiv, psyarxiv, etc.).',
                readOnly: false,
              }),
            },
            {
              description:
                'URLs to other entities or entity collections that have a relationship to the preprint entity.',
              readOnly: false,
            },
          ),
          type: Type.String({
            description: 'The type identifier of the preprint entity (`preprints`).',
            readOnly: false,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: {},
                relationships: {
                  node: { data: { id: '{node_id}', type: 'nodes' } },
                  primary_file: { data: { id: '{primary_file_id}', type: 'primary_files' } },
                  provider: { data: { id: '{preprint_provider_id}', type: 'providers' } },
                },
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/',
    tbValidator('param', Type.Object({ preprint_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/preprints/:preprint_id/',
    tbValidator('param', Type.Object({ preprint_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {},
        {
          examples: [
            {
              data: {
                attributes: { doi: '{doi}' },
                id: '{preprint_id}',
                relationships: {
                  primary_file: { data: { id: '{file_id}', type: 'primary_files' } },
                },
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/bibliographic_contributors/',
    tbValidator('param', Type.Object({ preprint_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/citation/',
    tbValidator('param', Type.Object({ preprint_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/citation/:style_id/',
    tbValidator('param', Type.Object({ style_id: Type.String(), preprint_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/contributors/',
    tbValidator('param', Type.Object({ preprint_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/preprints/:preprint_id/contributors/',
    tbValidator('param', Type.Object({ preprint_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Object(
            {
              bibliographic: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the contributor will be included in citations for the Preprint. The default value is true.',
                  readOnly: false,
                }),
              ),
              index: Type.Optional(
                Type.Integer({
                  description:
                    "The position of this contributor in the list of Preprint's contributors and in a Preprint's citations.",
                  readOnly: false,
                }),
              ),
              permission: Type.Optional(
                Type.Union([Type.Literal('read'), Type.Literal('write'), Type.Literal('admin')], {
                  description:
                    "The permission level of the contributor. The default value is 'write'.",
                  readOnly: false,
                }),
              ),
              unregistered_contributor: Type.Optional(
                Type.String({
                  description:
                    'The assigned name of the contributor if the contributor has not yet claimed their account.',
                  readOnly: true,
                }),
              ),
            },
            { description: 'The properties of the contributor entity.', readOnly: false },
          ),
        ),
        id: Type.Optional(
          Type.String({
            description:
              'The identifier of the contributor entity. Contributor identifiers have the form {preprint_id}-{user_id}.',
            readOnly: true,
          }),
        ),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.String({
                  description: 'A link to the the canonical API endpoint for the contributor.',
                  readOnly: true,
                }),
              ),
            },
            {
              description: 'URLs to alternative representations of the contributor entity.',
              readOnly: true,
            },
          ),
        ),
        relationships: Type.Object(
          {
            node: Type.String({
              description:
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              readOnly: true,
            }),
            user: Type.String({
              description:
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              readOnly: false,
            }),
          },
          {
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: true,
          },
        ),
        type: Type.String({
          description: 'The type identifier of the contributor entity (`contributors`).',
          readOnly: true,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprints/:preprint_id/contributors/:user_id/',
    tbValidator('param', Type.Object({ preprint_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
