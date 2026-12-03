import { t, type UnwrapSchema } from 'elysia'

export const RegistrationsModel = {
  registrations_readParams: t.Object({ registration_id: t.String() }),
  registrations_partial_updateParams: t.Object({ registration_id: t.String() }),
  registrations_partial_updateBody: t.Object(
    {
      attributes: t.Readonly(
        t.Object(
          {
            category: t.ReadonlyOptional(
              t.UnionEnum(
                [
                  'analysis',
                  'communication',
                  'data',
                  'hypothesis',
                  'instrumentation',
                  'methods and measures',
                  'procedure',
                  'project',
                  'software',
                  'other',
                ],
                {
                  description: 'The category of the registered node.',
                  readOnly: true,
                  default: undefined,
                },
              ),
            ),
            collection: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            current_user_can_comment: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                readOnly: true,
              }),
            ),
            current_user_permissions: t.ReadonlyOptional(
              t.Array(t.String(), {
                description:
                  'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              }),
            ),
            date_created: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_registered: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which this registration was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_withdrawn: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: t.ReadonlyOptional(
              t.String({ description: 'The description of the registered node.', readOnly: true }),
            ),
            embargo_end_date: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            fork: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not this registration represents a fork of another node.',
                readOnly: true,
              }),
            ),
            node_license: t.ReadonlyOptional(
              t.String({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                readOnly: true,
              }),
            ),
            pending_embargo_approval: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_registration_approval: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_withdrawal: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the registration is pending approval for withdrawal from project administrators.',
                readOnly: true,
              }),
            ),
            preprint: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              }),
            ),
            public: t.Optional(
              t.Boolean({
                description: 'Whether or not the registration is publicly visible.',
                readOnly: false,
              }),
            ),
            registered_meta: t.ReadonlyOptional(
              t.String({
                description: 'A dictionary with supplemental registration questions and responses.',
                readOnly: true,
              }),
            ),
            registration: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            registration_supplement: t.ReadonlyOptional(
              t.String({
                description: 'The title of the registration schema this registration conforms to.',
                readOnly: true,
              }),
            ),
            tags: t.ReadonlyOptional(
              t.Array(t.String(), {
                description: 'A list of strings that describe the registered node.',
                readOnly: true,
              }),
            ),
            template_from: t.ReadonlyOptional(
              t.String({
                description:
                  'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                readOnly: true,
              }),
            ),
            title: t.ReadonlyOptional(
              t.String({ description: 'The title of the registered node.', readOnly: true }),
            ),
            withdrawal_justification: t.ReadonlyOptional(
              t.String({
                description:
                  'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                readOnly: true,
              }),
            ),
            withdrawn: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not this registration has been withdrawn.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Attributes',
            description: 'The properties of the registration entity.',
            readOnly: true,
          },
        ),
      ),
      id: t.Readonly(
        t.String({ description: 'The unique identifier of the registration.', readOnly: true }),
      ),
      links: t.Readonly(
        t.Object(
          {
            html: t.ReadonlyOptional(
              t.String({
                description: "A link to the registration's page on the OSF.",
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the canonical API endpoint of this registration.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the registrations entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Readonly(
        t.Object(
          {
            affiliated_institutions: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of institutions this registration is affiliated with.',
                readOnly: true,
              }),
            ),
            children: t.ReadonlyOptional(
              t.String({
                description: "A link to the list of the registered node's children (components).",
                readOnly: true,
              }),
            ),
            citation: t.ReadonlyOptional(
              t.String({
                description: 'A link to the citation details of this registration.',
                readOnly: true,
              }),
            ),
            comments: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of comments on this registration.',
                readOnly: true,
              }),
            ),
            contributors: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of contributors on this registration.',
                readOnly: true,
              }),
            ),
            files: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of storage providers that have been enabled on this registration.',
                readOnly: true,
              }),
            ),
            forks: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are forks of this registration.',
                readOnly: true,
              }),
            ),
            identifiers: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                readOnly: true,
              }),
            ),
            linked_nodes: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are linked to this registration.',
                readOnly: true,
              }),
            ),
            logs: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of log actions pertaining to this registration.',
                readOnly: true,
              }),
            ),
            node_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              }),
            ),
            parent: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                readOnly: true,
              }),
            ),
            registered_by: t.ReadonlyOptional(
              t.String({
                description: 'A link to the user that initiated this registration.',
                readOnly: true,
              }),
            ),
            registered_from: t.ReadonlyOptional(
              t.String({
                description: 'A link to the node that this registration was registered from.',
                readOnly: true,
              }),
            ),
            registration_schema: t.ReadonlyOptional(
              t.String({
                description: 'A link to the metaschema that this registration conforms to.',
                readOnly: true,
              }),
            ),
            root: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                readOnly: true,
              }),
            ),
            view_only_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of view only links that have been created for this registration.',
                readOnly: true,
              }),
            ),
            wikis: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of wiki pages for this registration.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            readOnly: true,
          },
        ),
      ),
      type: t.Readonly(
        t.String({
          description: 'The type identifier of the registration entity (`registrations`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          attributes: {
            draft_registration: '{draft_registration_id}',
            lift_embargo: '2017-05-10T20:44:03.185000',
            registration_choice: 'embargo',
          },
          type: 'registrations',
        },
      },
      title: 'Registration',
    },
  ),
  registrations_children_listParams: t.Object({ registration_id: t.String() }),
  registrations_citations_listParams: t.Object({ registration_id: t.String() }),
  registrations_citation_readParams: t.Object({
    registration_id: t.String(),
    citation_id: t.String(),
  }),
  registrations_comments_listParams: t.Object({ registration_id: t.String() }),
  registrations_contributors_listParams: t.Object({ registration_id: t.String() }),
  registrations_contributors_readParams: t.Object({
    registration_id: t.String(),
    user_id: t.String(),
  }),
  registrations_providers_listParams: t.Object({ registration_id: t.String() }),
  registrations_files_listParams: t.Object({ registration_id: t.String(), provider: t.String() }),
  registrations_files_readParams: t.Object({
    registration_id: t.String(),
    provider: t.String(),
    path: t.String(),
  }),
  registrations_forks_listParams: t.Object({ registration_id: t.String() }),
  registrations_forks_createParams: t.Object({ registration_id: t.String() }),
  registrations_forks_createBody: t.Object(
    {
      attributes: t.Readonly(
        t.Object(
          {
            category: t.ReadonlyOptional(
              t.UnionEnum(
                [
                  'analysis',
                  'communication',
                  'data',
                  'hypothesis',
                  'instrumentation',
                  'methods and measures',
                  'procedure',
                  'project',
                  'software',
                  'other',
                ],
                {
                  description: 'The category of the registered node.',
                  readOnly: true,
                  default: undefined,
                },
              ),
            ),
            collection: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            current_user_can_comment: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                readOnly: true,
              }),
            ),
            current_user_permissions: t.ReadonlyOptional(
              t.Array(t.String(), {
                description:
                  'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              }),
            ),
            date_created: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_registered: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which this registration was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_withdrawn: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: t.ReadonlyOptional(
              t.String({ description: 'The description of the registered node.', readOnly: true }),
            ),
            embargo_end_date: t.ReadonlyOptional(
              t.Date({
                description:
                  'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            fork: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not this registration represents a fork of another node.',
                readOnly: true,
              }),
            ),
            node_license: t.ReadonlyOptional(
              t.String({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                readOnly: true,
              }),
            ),
            pending_embargo_approval: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_registration_approval: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the registration is pending approval from project administrators.',
                readOnly: true,
              }),
            ),
            pending_withdrawal: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not the registration is pending approval for withdrawal from project administrators.',
                readOnly: true,
              }),
            ),
            preprint: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              }),
            ),
            public: t.Optional(
              t.Boolean({
                description: 'Whether or not the registration is publicly visible.',
                readOnly: false,
              }),
            ),
            registered_meta: t.ReadonlyOptional(
              t.String({
                description: 'A dictionary with supplemental registration questions and responses.',
                readOnly: true,
              }),
            ),
            registration: t.ReadonlyOptional(
              t.Boolean({
                description:
                  'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            registration_supplement: t.ReadonlyOptional(
              t.String({
                description: 'The title of the registration schema this registration conforms to.',
                readOnly: true,
              }),
            ),
            tags: t.ReadonlyOptional(
              t.Array(t.String(), {
                description: 'A list of strings that describe the registered node.',
                readOnly: true,
              }),
            ),
            template_from: t.ReadonlyOptional(
              t.String({
                description:
                  'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                readOnly: true,
              }),
            ),
            title: t.ReadonlyOptional(
              t.String({ description: 'The title of the registered node.', readOnly: true }),
            ),
            withdrawal_justification: t.ReadonlyOptional(
              t.String({
                description:
                  'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                readOnly: true,
              }),
            ),
            withdrawn: t.ReadonlyOptional(
              t.Boolean({
                description: 'Whether or not this registration has been withdrawn.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Attributes',
            description: 'The properties of the registration entity.',
            readOnly: true,
          },
        ),
      ),
      id: t.Readonly(
        t.String({ description: 'The unique identifier of the registration.', readOnly: true }),
      ),
      links: t.Readonly(
        t.Object(
          {
            html: t.ReadonlyOptional(
              t.String({
                description: "A link to the registration's page on the OSF.",
                readOnly: true,
              }),
            ),
            self: t.ReadonlyOptional(
              t.String({
                description: 'A link to the canonical API endpoint of this registration.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the registrations entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Readonly(
        t.Object(
          {
            affiliated_institutions: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of institutions this registration is affiliated with.',
                readOnly: true,
              }),
            ),
            children: t.ReadonlyOptional(
              t.String({
                description: "A link to the list of the registered node's children (components).",
                readOnly: true,
              }),
            ),
            citation: t.ReadonlyOptional(
              t.String({
                description: 'A link to the citation details of this registration.',
                readOnly: true,
              }),
            ),
            comments: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of comments on this registration.',
                readOnly: true,
              }),
            ),
            contributors: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of contributors on this registration.',
                readOnly: true,
              }),
            ),
            files: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of storage providers that have been enabled on this registration.',
                readOnly: true,
              }),
            ),
            forks: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are forks of this registration.',
                readOnly: true,
              }),
            ),
            identifiers: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                readOnly: true,
              }),
            ),
            linked_nodes: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes that are linked to this registration.',
                readOnly: true,
              }),
            ),
            logs: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of log actions pertaining to this registration.',
                readOnly: true,
              }),
            ),
            node_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                readOnly: true,
              }),
            ),
            parent: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                readOnly: true,
              }),
            ),
            registered_by: t.ReadonlyOptional(
              t.String({
                description: 'A link to the user that initiated this registration.',
                readOnly: true,
              }),
            ),
            registered_from: t.ReadonlyOptional(
              t.String({
                description: 'A link to the node that this registration was registered from.',
                readOnly: true,
              }),
            ),
            registration_schema: t.ReadonlyOptional(
              t.String({
                description: 'A link to the metaschema that this registration conforms to.',
                readOnly: true,
              }),
            ),
            root: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                readOnly: true,
              }),
            ),
            view_only_links: t.ReadonlyOptional(
              t.String({
                description:
                  'A link to the list of view only links that have been created for this registration.',
                readOnly: true,
              }),
            ),
            wikis: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of wiki pages for this registration.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            readOnly: true,
          },
        ),
      ),
      type: t.Readonly(
        t.String({
          description: 'The type identifier of the registration entity (`registrations`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          attributes: {
            draft_registration: '{draft_registration_id}',
            lift_embargo: '2017-05-10T20:44:03.185000',
            registration_choice: 'embargo',
          },
          type: 'registrations',
        },
      },
      title: 'Registration',
    },
  ),
  registrations_identifiers_listParams: t.Object({ registration_id: t.String() }),
  registrations_institutions_listParams: t.Object({ registration_id: t.String() }),
  registrations_linked_nodes_listParams: t.Object({ registration_id: t.String() }),
  registrations_logs_listParams: t.Object({ registration_id: t.String() }),
  registrations_view_only_links_listParams: t.Object({ registration_id: t.String() }),
  registrations_view_only_links_readParams: t.Object({
    registration_id: t.String(),
    link_id: t.String(),
  }),
  registrations_wikis_listParams: t.Object({ registration_id: t.String() }),
} as const

export type RegistrationsModel = {
  [k in keyof typeof RegistrationsModel]: UnwrapSchema<(typeof RegistrationsModel)[k]>
}
