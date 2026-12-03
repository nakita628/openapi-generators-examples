import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const registrationsHandler = new Hono()
  .get('/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/registrations/:registration_id/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registrations/:registration_id/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              category: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('analysis'),
                    Type.Literal('communication'),
                    Type.Literal('data'),
                    Type.Literal('hypothesis'),
                    Type.Literal('instrumentation'),
                    Type.Literal('methods and measures'),
                    Type.Literal('procedure'),
                    Type.Literal('project'),
                    Type.Literal('software'),
                    Type.Literal('other'),
                  ],
                  { description: 'The category of the registered node.', readOnly: true },
                ),
              ),
              collection: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              current_user_can_comment: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  readOnly: true,
                }),
              ),
              current_user_permissions: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                }),
              ),
              date_created: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_registered: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_withdrawn: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Type.Optional(
                Type.String({
                  description: 'The description of the registered node.',
                  readOnly: true,
                }),
              ),
              embargo_end_date: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              fork: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this registration represents a fork of another node.',
                  readOnly: true,
                }),
              ),
              node_license: Type.Optional(
                Type.String({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  readOnly: true,
                }),
              ),
              pending_embargo_approval: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  readOnly: true,
                }),
              ),
              pending_registration_approval: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the registration is pending approval from project administrators.',
                  readOnly: true,
                }),
              ),
              pending_withdrawal: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  readOnly: true,
                }),
              ),
              preprint: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                }),
              ),
              public: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not the registration is publicly visible.',
                  readOnly: false,
                }),
              ),
              registered_meta: Type.Optional(
                Type.String({
                  description:
                    'A dictionary with supplemental registration questions and responses.',
                  readOnly: true,
                }),
              ),
              registration: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              registration_supplement: Type.Optional(
                Type.String({
                  description:
                    'The title of the registration schema this registration conforms to.',
                  readOnly: true,
                }),
              ),
              tags: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'A list of strings that describe the registered node.',
                  readOnly: true,
                }),
              ),
              template_from: Type.Optional(
                Type.String({
                  description:
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  readOnly: true,
                }),
              ),
              title: Type.Optional(
                Type.String({ description: 'The title of the registered node.', readOnly: true }),
              ),
              withdrawal_justification: Type.Optional(
                Type.String({
                  description:
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  readOnly: true,
                }),
              ),
              withdrawn: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not this registration has been withdrawn.',
                  readOnly: true,
                }),
              ),
            },
            { description: 'The properties of the registration entity.', readOnly: true },
          ),
          id: Type.String({
            description: 'The unique identifier of the registration.',
            readOnly: true,
          }),
          links: Type.Object(
            {
              html: Type.Optional(
                Type.String({
                  description: "A link to the registration's page on the OSF.",
                  readOnly: true,
                }),
              ),
              self: Type.Optional(
                Type.String({
                  description: 'A link to the canonical API endpoint of this registration.',
                  readOnly: true,
                }),
              ),
            },
            {
              description: 'URLs to alternative representations of the registrations entity.',
              readOnly: true,
            },
          ),
          relationships: Type.Object(
            {
              affiliated_institutions: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of institutions this registration is affiliated with.',
                  readOnly: true,
                }),
              ),
              children: Type.Optional(
                Type.String({
                  description: "A link to the list of the registered node's children (components).",
                  readOnly: true,
                }),
              ),
              citation: Type.Optional(
                Type.String({
                  description: 'A link to the citation details of this registration.',
                  readOnly: true,
                }),
              ),
              comments: Type.Optional(
                Type.String({
                  description: 'A link to the list of comments on this registration.',
                  readOnly: true,
                }),
              ),
              contributors: Type.Optional(
                Type.String({
                  description: 'A link to the list of contributors on this registration.',
                  readOnly: true,
                }),
              ),
              files: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of storage providers that have been enabled on this registration.',
                  readOnly: true,
                }),
              ),
              forks: Type.Optional(
                Type.String({
                  description: 'A link to the list of nodes that are forks of this registration.',
                  readOnly: true,
                }),
              ),
              identifiers: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                }),
              ),
              linked_nodes: Type.Optional(
                Type.String({
                  description: 'A link to the list of nodes that are linked to this registration.',
                  readOnly: true,
                }),
              ),
              logs: Type.Optional(
                Type.String({
                  description: 'A link to the list of log actions pertaining to this registration.',
                  readOnly: true,
                }),
              ),
              node_links: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                }),
              ),
              parent: Type.Optional(
                Type.String({
                  description:
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  readOnly: true,
                }),
              ),
              registered_by: Type.Optional(
                Type.String({
                  description: 'A link to the user that initiated this registration.',
                  readOnly: true,
                }),
              ),
              registered_from: Type.Optional(
                Type.String({
                  description: 'A link to the node that this registration was registered from.',
                  readOnly: true,
                }),
              ),
              registration_schema: Type.Optional(
                Type.String({
                  description: 'A link to the metaschema that this registration conforms to.',
                  readOnly: true,
                }),
              ),
              root: Type.Optional(
                Type.String({
                  description:
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  readOnly: true,
                }),
              ),
              view_only_links: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of view only links that have been created for this registration.',
                  readOnly: true,
                }),
              ),
              wikis: Type.Optional(
                Type.String({
                  description: 'A link to the list of wiki pages for this registration.',
                  readOnly: true,
                }),
              ),
            },
            {
              description:
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              readOnly: true,
            },
          ),
          type: Type.String({
            description: 'The type identifier of the registration entity (`registrations`).',
            readOnly: true,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: {
                  draft_registration: '{draft_registration_id}',
                  lift_embargo: '2017-05-10T20:44:03.185000',
                  registration_choice: 'embargo',
                },
                type: 'registrations',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/children/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/:citation_id/',
    tbValidator(
      'param',
      Type.Object({ registration_id: Type.String(), citation_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/comments/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/:user_id/',
    tbValidator('param', Type.Object({ registration_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/',
    tbValidator('param', Type.Object({ registration_id: Type.String(), provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/:path/',
    tbValidator(
      'param',
      Type.Object({ registration_id: Type.String(), provider: Type.String(), path: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/forks/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrations/:registration_id/forks/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              category: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('analysis'),
                    Type.Literal('communication'),
                    Type.Literal('data'),
                    Type.Literal('hypothesis'),
                    Type.Literal('instrumentation'),
                    Type.Literal('methods and measures'),
                    Type.Literal('procedure'),
                    Type.Literal('project'),
                    Type.Literal('software'),
                    Type.Literal('other'),
                  ],
                  { description: 'The category of the registered node.', readOnly: true },
                ),
              ),
              collection: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              current_user_can_comment: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  readOnly: true,
                }),
              ),
              current_user_permissions: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                }),
              ),
              date_created: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_registered: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_withdrawn: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Type.Optional(
                Type.String({
                  description: 'The description of the registered node.',
                  readOnly: true,
                }),
              ),
              embargo_end_date: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              fork: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this registration represents a fork of another node.',
                  readOnly: true,
                }),
              ),
              node_license: Type.Optional(
                Type.String({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  readOnly: true,
                }),
              ),
              pending_embargo_approval: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  readOnly: true,
                }),
              ),
              pending_registration_approval: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the registration is pending approval from project administrators.',
                  readOnly: true,
                }),
              ),
              pending_withdrawal: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  readOnly: true,
                }),
              ),
              preprint: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                }),
              ),
              public: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not the registration is publicly visible.',
                  readOnly: false,
                }),
              ),
              registered_meta: Type.Optional(
                Type.String({
                  description:
                    'A dictionary with supplemental registration questions and responses.',
                  readOnly: true,
                }),
              ),
              registration: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              registration_supplement: Type.Optional(
                Type.String({
                  description:
                    'The title of the registration schema this registration conforms to.',
                  readOnly: true,
                }),
              ),
              tags: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'A list of strings that describe the registered node.',
                  readOnly: true,
                }),
              ),
              template_from: Type.Optional(
                Type.String({
                  description:
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  readOnly: true,
                }),
              ),
              title: Type.Optional(
                Type.String({ description: 'The title of the registered node.', readOnly: true }),
              ),
              withdrawal_justification: Type.Optional(
                Type.String({
                  description:
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  readOnly: true,
                }),
              ),
              withdrawn: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not this registration has been withdrawn.',
                  readOnly: true,
                }),
              ),
            },
            { description: 'The properties of the registration entity.', readOnly: true },
          ),
          id: Type.String({
            description: 'The unique identifier of the registration.',
            readOnly: true,
          }),
          links: Type.Object(
            {
              html: Type.Optional(
                Type.String({
                  description: "A link to the registration's page on the OSF.",
                  readOnly: true,
                }),
              ),
              self: Type.Optional(
                Type.String({
                  description: 'A link to the canonical API endpoint of this registration.',
                  readOnly: true,
                }),
              ),
            },
            {
              description: 'URLs to alternative representations of the registrations entity.',
              readOnly: true,
            },
          ),
          relationships: Type.Object(
            {
              affiliated_institutions: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of institutions this registration is affiliated with.',
                  readOnly: true,
                }),
              ),
              children: Type.Optional(
                Type.String({
                  description: "A link to the list of the registered node's children (components).",
                  readOnly: true,
                }),
              ),
              citation: Type.Optional(
                Type.String({
                  description: 'A link to the citation details of this registration.',
                  readOnly: true,
                }),
              ),
              comments: Type.Optional(
                Type.String({
                  description: 'A link to the list of comments on this registration.',
                  readOnly: true,
                }),
              ),
              contributors: Type.Optional(
                Type.String({
                  description: 'A link to the list of contributors on this registration.',
                  readOnly: true,
                }),
              ),
              files: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of storage providers that have been enabled on this registration.',
                  readOnly: true,
                }),
              ),
              forks: Type.Optional(
                Type.String({
                  description: 'A link to the list of nodes that are forks of this registration.',
                  readOnly: true,
                }),
              ),
              identifiers: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                }),
              ),
              linked_nodes: Type.Optional(
                Type.String({
                  description: 'A link to the list of nodes that are linked to this registration.',
                  readOnly: true,
                }),
              ),
              logs: Type.Optional(
                Type.String({
                  description: 'A link to the list of log actions pertaining to this registration.',
                  readOnly: true,
                }),
              ),
              node_links: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                }),
              ),
              parent: Type.Optional(
                Type.String({
                  description:
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  readOnly: true,
                }),
              ),
              registered_by: Type.Optional(
                Type.String({
                  description: 'A link to the user that initiated this registration.',
                  readOnly: true,
                }),
              ),
              registered_from: Type.Optional(
                Type.String({
                  description: 'A link to the node that this registration was registered from.',
                  readOnly: true,
                }),
              ),
              registration_schema: Type.Optional(
                Type.String({
                  description: 'A link to the metaschema that this registration conforms to.',
                  readOnly: true,
                }),
              ),
              root: Type.Optional(
                Type.String({
                  description:
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  readOnly: true,
                }),
              ),
              view_only_links: Type.Optional(
                Type.String({
                  description:
                    'A link to the list of view only links that have been created for this registration.',
                  readOnly: true,
                }),
              ),
              wikis: Type.Optional(
                Type.String({
                  description: 'A link to the list of wiki pages for this registration.',
                  readOnly: true,
                }),
              ),
            },
            {
              description:
                'URLs to other entities or entity collections that have a relationship to the registration entity.',
              readOnly: true,
            },
          ),
          type: Type.String({
            description: 'The type identifier of the registration entity (`registrations`).',
            readOnly: true,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: {
                  draft_registration: '{draft_registration_id}',
                  lift_embargo: '2017-05-10T20:44:03.185000',
                  registration_choice: 'embargo',
                },
                type: 'registrations',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/identifiers/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/institutions/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/linked_nodes/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/logs/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/:link_id/',
    tbValidator('param', Type.Object({ registration_id: Type.String(), link_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/wikis/',
    tbValidator('param', Type.Object({ registration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
