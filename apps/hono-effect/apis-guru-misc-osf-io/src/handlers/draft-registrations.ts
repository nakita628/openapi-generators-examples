import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const draftRegistrationsHandler = new Hono()
  .get('/draft_registrations/', (c) => { throw new Error('Not implemented') })
  .post(
    '/draft_registrations/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Struct({
            category: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The category of the Draft Registration.',
                readOnly: false,
              }),
            ),
            current_user_permissions: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'The current users permission level for the Draft Registration.',
                readOnly: true,
              }),
            ),
            datetime_initiated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            datetime_updated: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the Draft Registration.',
                readOnly: false,
              }),
            ),
            has_project: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'This indicates whether a Draft Registration was branched from a project.',
                readOnly: true,
              }),
            ),
            node_license: Schema.optionalKey(
              Schema.Struct({
                copyright_holders: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'A copyright holders for the license.',
                      readOnly: true,
                    }),
                  ).annotate({
                    description: 'A list of names of copyright holders for the license.',
                    readOnly: false,
                  }),
                ),
                year: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The year the copyright was made.',
                    readOnly: false,
                  }),
                ),
              }),
            ),
            registration_metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'This is a legacy format for `registration_responses`.',
                readOnly: false,
              }),
            ),
            registration_responses: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A dictionary of question IDs and responses from the registration schema.',
                readOnly: false,
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'The searchable tags of the Draft Registration.',
                readOnly: false,
              }),
            ),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The title of the Draft Registration.',
                readOnly: false,
              }),
            ),
          }).annotate({
            description: 'The properties of the Draft Registration entity.',
            readOnly: false,
          }),
          id: Schema.String.annotate({
            description: 'The unique identifier of the draft registration entity.',
            readOnly: true,
          }),
          links: Schema.Struct({
            html: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "A link to the draft registration's page on the OSF.",
              readOnly: true,
            }),
          }).annotate({
            description: 'URLs to alternative representations of the draft registration entity.',
            readOnly: true,
          }),
          relationships: Schema.Struct({
            branched_from: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the node that this draft registration was created from.',
                readOnly: true,
              }),
            ),
            initiator: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A link to the user who initiated the draft registration.',
                readOnly: true,
              }),
            ),
            registration_schema: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A link to the detailed registration schema that this draft conforms to.',
                readOnly: true,
              }),
            ),
          }).annotate({
            description:
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            readOnly: true,
          }),
          type: Schema.String.annotate({
            description:
              'The type identifier of the draft registration entity (`draft_registrations`).',
            readOnly: true,
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              data: {
                relationships: {
                  registration_schema: {
                    data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
                  },
                },
                type: 'draft_registrations',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/draft_registrations/:draft_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/draft_registrations/:draft_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: {
                  registration_responses: { summary: 'Test Value' },
                  title: 'test title change',
                },
                id: '626ffc1ad90ebe0011fc7601',
                type: 'draft_registrations',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/draft_registrations/:draft_id/contributors/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              bibliographic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the contributor will be included in citations for the node. The default value is true.',
                  readOnly: false,
                }),
              ),
              index: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The position of this contributor in the list of project contributors and in project citations.',
                  readOnly: false,
                }),
              ),
              permission: Schema.optionalKey(
                Schema.Literals(['read', 'write', 'admin']).annotate({
                  description:
                    "The permission level of the contributor. The default value is 'write'.",
                  readOnly: false,
                }),
              ),
              unregistered_contributor: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The assigned name of the contributor if the contributor has not yet claimed their account.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'The properties of the contributor entity.',
              readOnly: false,
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the the canonical API endpoint for the contributor.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the contributor entity.',
              readOnly: true,
            }),
          ),
          relationships: Schema.Struct({
            node: Schema.String.annotate({
              description:
                'A relationship to the node that was created for the preprint, or from which the preprint was created.',
              readOnly: true,
            }),
            user: Schema.String.annotate({
              description:
                "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
              readOnly: false,
            }),
          }).annotate({
            description:
              'URLs to other entities or entity collections that have a relationship to the contributor entity.',
            readOnly: false,
          }),
          type: Schema.String.annotate({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: {},
                relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                type: 'contributors',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/:user_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String, user_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/institutions/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/subjects/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ draft_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
