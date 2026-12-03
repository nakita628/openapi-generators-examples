import { t, type UnwrapSchema } from 'elysia'

export const DraftRegistrationsModel = {
  draft_registrations_createBody: t.Object(
    {
      attributes: t.Object(
        {
          category: t.Optional(
            t.String({ description: 'The category of the Draft Registration.', readOnly: false }),
          ),
          current_user_permissions: t.ReadonlyOptional(
            t.Array(t.String(), {
              description: 'The current users permission level for the Draft Registration.',
              readOnly: true,
            }),
          ),
          datetime_initiated: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          datetime_updated: t.ReadonlyOptional(
            t.Date({
              description:
                'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          description: t.Optional(
            t.String({
              description: 'The description of the Draft Registration.',
              readOnly: false,
            }),
          ),
          has_project: t.ReadonlyOptional(
            t.Boolean({
              description:
                'This indicates whether a Draft Registration was branched from a project.',
              readOnly: true,
            }),
          ),
          node_license: t.Optional(
            t.Object(
              {
                copyright_holders: t.Optional(
                  t.Array(
                    t.String({
                      description: 'A copyright holders for the license.',
                      readOnly: true,
                    }),
                    {
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    },
                  ),
                ),
                year: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The year the copyright was made.',
                    readOnly: false,
                  }),
                ),
              },
              { title: 'Node License' },
            ),
          ),
          registration_metadata: t.Optional(
            t.Object(
              {},
              {
                description: 'This is a legacy format for `registration_responses`.',
                readOnly: false,
              },
            ),
          ),
          registration_responses: t.Optional(
            t.Object(
              {},
              {
                description:
                  'A dictionary of question IDs and responses from the registration schema.',
                readOnly: false,
              },
            ),
          ),
          tags: t.Optional(
            t.Array(t.String(), {
              description: 'The searchable tags of the Draft Registration.',
              readOnly: false,
            }),
          ),
          title: t.Optional(
            t.String({ description: 'The title of the Draft Registration.', readOnly: false }),
          ),
        },
        {
          title: 'Attributes',
          description: 'The properties of the Draft Registration entity.',
          readOnly: false,
        },
      ),
      id: t.Readonly(
        t.String({
          description: 'The unique identifier of the draft registration entity.',
          readOnly: true,
        }),
      ),
      links: t.Readonly(
        t.Object(
          {
            html: t.Readonly(
              t.String({
                description: "A link to the draft registration's page on the OSF.",
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the draft registration entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Readonly(
        t.Object(
          {
            branched_from: t.ReadonlyOptional(
              t.String({
                description: 'A link to the node that this draft registration was created from.',
                readOnly: true,
              }),
            ),
            initiator: t.ReadonlyOptional(
              t.String({
                description: 'A link to the user who initiated the draft registration.',
                readOnly: true,
              }),
            ),
            registration_schema: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the detailed registration schema that this draft conforms to.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
            readOnly: true,
          },
        ),
      ),
      type: t.Readonly(
        t.String({
          description:
            'The type identifier of the draft registration entity (`draft_registrations`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          relationships: {
            registration_schema: {
              data: { id: '61e02b6c90de34000ae3447a', type: 'registration_schemas' },
            },
          },
          type: 'draft_registrations',
        },
      },
      title: 'Draft Registration',
    },
  ),
  getDraft_registrationsByDraft_idParams: t.Object({ draft_id: t.String() }),
  deleteDraft_registrationsByDraft_idParams: t.Object({ draft_id: t.String() }),
  patchDraft_registrationsByDraft_idParams: t.Object({ draft_id: t.String() }),
  patchDraft_registrationsByDraft_idBody: t.Object(
    {},
    {
      example: {
        data: {
          attributes: {
            registration_responses: { summary: 'Test Value' },
            title: 'test title change',
          },
          id: '626ffc1ad90ebe0011fc7601',
          type: 'draft_registrations',
        },
      },
    },
  ),
  draft_registration_contributors_listParams: t.Object({ draft_id: t.String() }),
  draft_registration_contributors_createParams: t.Object({ draft_id: t.String() }),
  draft_registration_contributors_createBody: t.Object(
    {
      attributes: t.Optional(
        t.Object(
          {
            bibliographic: t.Optional(
              t.Boolean({
                description:
                  'Whether or not the contributor will be included in citations for the node. The default value is true.',
                readOnly: false,
              }),
            ),
            index: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The position of this contributor in the list of project contributors and in project citations.',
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
            'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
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
      relationships: t.Object(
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
          readOnly: false,
        },
      ),
      type: t.Readonly(
        t.String({
          description: 'The type identifier of the contributor entity (`contributors`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          attributes: {},
          relationships: { user: { data: { id: 'guid0', type: 'users' } } },
          type: 'contributors',
        },
      },
      title: 'Contributor',
    },
  ),
  getDraft_registrationsByDraft_idContributorsByUser_idParams: t.Object({
    draft_id: t.String(),
    user_id: t.String(),
  }),
  getDraft_registrationsByDraft_idInstitutionsParams: t.Object({ draft_id: t.String() }),
  nodes_draft_registrations_subjectsParams: t.Object({ draft_id: t.String() }),
} as const

export type DraftRegistrationsModel = {
  [k in keyof typeof DraftRegistrationsModel]: UnwrapSchema<(typeof DraftRegistrationsModel)[k]>
}
