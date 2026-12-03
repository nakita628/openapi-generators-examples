import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const draftRegistrationsHandler = new Hono()
  .get('/draft_registrations/', (c) => { throw new Error('Not implemented') })
  .post(
    '/draft_registrations/',
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              category: Type.Optional(
                Type.String({
                  description: 'The category of the Draft Registration.',
                  readOnly: false,
                }),
              ),
              current_user_permissions: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The current users permission level for the Draft Registration.',
                  readOnly: true,
                }),
              ),
              datetime_initiated: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              datetime_updated: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Type.Optional(
                Type.String({
                  description: 'The description of the Draft Registration.',
                  readOnly: false,
                }),
              ),
              has_project: Type.Optional(
                Type.Boolean({
                  description:
                    'This indicates whether a Draft Registration was branched from a project.',
                  readOnly: true,
                }),
              ),
              node_license: Type.Optional(
                Type.Object({
                  copyright_holders: Type.Optional(
                    Type.Array(
                      Type.String({
                        description: 'A copyright holders for the license.',
                        readOnly: true,
                      }),
                      {
                        description: 'A list of names of copyright holders for the license.',
                        readOnly: false,
                      },
                    ),
                  ),
                  year: Type.Optional(
                    Type.Integer({
                      description: 'The year the copyright was made.',
                      readOnly: false,
                    }),
                  ),
                }),
              ),
              registration_metadata: Type.Optional(
                Type.Object(
                  {},
                  {
                    description: 'This is a legacy format for `registration_responses`.',
                    readOnly: false,
                  },
                ),
              ),
              registration_responses: Type.Optional(
                Type.Object(
                  {},
                  {
                    description:
                      'A dictionary of question IDs and responses from the registration schema.',
                    readOnly: false,
                  },
                ),
              ),
              tags: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'The searchable tags of the Draft Registration.',
                  readOnly: false,
                }),
              ),
              title: Type.Optional(
                Type.String({
                  description: 'The title of the Draft Registration.',
                  readOnly: false,
                }),
              ),
            },
            { description: 'The properties of the Draft Registration entity.', readOnly: false },
          ),
          id: Type.String({
            description: 'The unique identifier of the draft registration entity.',
            readOnly: true,
          }),
          links: Type.Object(
            {
              html: Type.String({
                description: "A link to the draft registration's page on the OSF.",
                readOnly: true,
              }),
            },
            {
              description: 'URLs to alternative representations of the draft registration entity.',
              readOnly: true,
            },
          ),
          relationships: Type.Object(
            {
              branched_from: Type.Optional(
                Type.String({
                  description: 'A link to the node that this draft registration was created from.',
                  readOnly: true,
                }),
              ),
              initiator: Type.Optional(
                Type.String({
                  description: 'A link to the user who initiated the draft registration.',
                  readOnly: true,
                }),
              ),
              registration_schema: Type.Optional(
                Type.String({
                  description:
                    'A link to the detailed registration schema that this draft conforms to.',
                  readOnly: true,
                }),
              ),
            },
            {
              description:
                'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
              readOnly: true,
            },
          ),
          type: Type.String({
            description:
              'The type identifier of the draft registration entity (`draft_registrations`).',
            readOnly: true,
          }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/',
    tbValidator('param', Type.Object({ draft_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/draft_registrations/:draft_id/',
    tbValidator('param', Type.Object({ draft_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/draft_registrations/:draft_id/',
    tbValidator('param', Type.Object({ draft_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {},
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/',
    tbValidator('param', Type.Object({ draft_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/draft_registrations/:draft_id/contributors/',
    tbValidator('param', Type.Object({ draft_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Optional(
            Type.Object(
              {
                bibliographic: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not the contributor will be included in citations for the node. The default value is true.',
                    readOnly: false,
                  }),
                ),
                index: Type.Optional(
                  Type.Integer({
                    description:
                      'The position of this contributor in the list of project contributors and in project citations.',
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
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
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
              readOnly: false,
            },
          ),
          type: Type.String({
            description: 'The type identifier of the contributor entity (`contributors`).',
            readOnly: true,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: {},
                relationships: { user: { data: { id: 'guid0', type: 'users' } } },
                type: 'contributors',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/contributors/:user_id/',
    tbValidator('param', Type.Object({ draft_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/institutions/',
    tbValidator('param', Type.Object({ draft_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/draft_registrations/:draft_id/subjects/',
    tbValidator('param', Type.Object({ draft_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
