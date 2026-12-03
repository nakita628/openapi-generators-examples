import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const registrationsHandler = new Hono()
  .get('/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/registrations/:registration_id/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registrations/:registration_id/',
    sValidator('param', type({ registration_id: 'string' })),
    sValidator(
      'json',
      type({
        attributes: type({
          'category?': type(
            "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
          ).describe('The category of the registered node.'),
          'collection?': type('boolean').describe(
            'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'current_user_can_comment?': type('boolean').describe(
            'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
          ),
          'current_user_permissions?': type('string[]').describe(
            'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
          ),
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the registered node was created, as an iso8601 formatted timestamp.',
          ),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
          ),
          'date_registered?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which this registration was created, as an iso8601 formatted timestamp.',
          ),
          'date_withdrawn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the registered node.'),
          'embargo_end_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
          ),
          'fork?': type('boolean').describe(
            'Whether or not this registration represents a fork of another node.',
          ),
          'node_license?': type('string').describe(
            'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
          ),
          'pending_embargo_approval?': type('boolean').describe(
            'Whether or not the embargo associated with this registration is pending approval from project administrators.',
          ),
          'pending_registration_approval?': type('boolean').describe(
            'Whether or not the registration is pending approval from project administrators.',
          ),
          'pending_withdrawal?': type('boolean').describe(
            'Whether or not the registration is pending approval for withdrawal from project administrators.',
          ),
          'preprint?': type('boolean').describe(
            'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
          ),
          'public?': type('boolean').describe(
            'Whether or not the registration is publicly visible.',
          ),
          'registered_meta?': type('string').describe(
            'A dictionary with supplemental registration questions and responses.',
          ),
          'registration?': type('boolean').describe(
            'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
          ),
          'registration_supplement?': type('string').describe(
            'The title of the registration schema this registration conforms to.',
          ),
          'tags?': type('string[]').describe(
            'A list of strings that describe the registered node.',
          ),
          'template_from?': type('string').describe(
            'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
          ),
          'title?': type('string').describe('The title of the registered node.'),
          'withdrawal_justification?': type('string').describe(
            'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
          ),
          'withdrawn?': type('boolean').describe(
            'Whether or not this registration has been withdrawn.',
          ),
        }).describe('The properties of the registration entity.'),
        id: type('string').describe('The unique identifier of the registration.'),
        links: type({
          'html?': type('string.url').describe("A link to the registration's page on the OSF."),
          'self?': type('string.url').describe(
            'A link to the canonical API endpoint of this registration.',
          ),
        }).describe('URLs to alternative representations of the registrations entity.'),
        relationships: type({
          'affiliated_institutions?': type('string').describe(
            'A link to the list of institutions this registration is affiliated with.',
          ),
          'children?': type('string').describe(
            "A link to the list of the registered node's children (components).",
          ),
          'citation?': type('string').describe(
            'A link to the citation details of this registration.',
          ),
          'comments?': type('string').describe(
            'A link to the list of comments on this registration.',
          ),
          'contributors?': type('string').describe(
            'A link to the list of contributors on this registration.',
          ),
          'files?': type('string').describe(
            'A link to the list of storage providers that have been enabled on this registration.',
          ),
          'forks?': type('string').describe(
            'A link to the list of nodes that are forks of this registration.',
          ),
          'identifiers?': type('string').describe(
            'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
          ),
          'linked_nodes?': type('string').describe(
            'A link to the list of nodes that are linked to this registration.',
          ),
          'logs?': type('string').describe(
            'A link to the list of log actions pertaining to this registration.',
          ),
          'node_links?': type('string').describe(
            'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
          ),
          'parent?': type('string').describe(
            'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
          ),
          'registered_by?': type('string').describe(
            'A link to the user that initiated this registration.',
          ),
          'registered_from?': type('string').describe(
            'A link to the node that this registration was registered from.',
          ),
          'registration_schema?': type('string').describe(
            'A link to the metaschema that this registration conforms to.',
          ),
          'root?': type('string').describe(
            'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
          ),
          'view_only_links?': type('string').describe(
            'A link to the list of view only links that have been created for this registration.',
          ),
          'wikis?': type('string').describe(
            'A link to the list of wiki pages for this registration.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the registration entity.',
        ),
        type: type('string').describe(
          'The type identifier of the registration entity (`registrations`).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/children/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/:citation_id/',
    sValidator('param', type({ registration_id: 'string', citation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/comments/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/:user_id/',
    sValidator('param', type({ registration_id: 'string', user_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/',
    sValidator('param', type({ registration_id: 'string', provider: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/:path/',
    sValidator('param', type({ registration_id: 'string', provider: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/forks/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrations/:registration_id/forks/',
    sValidator('param', type({ registration_id: 'string' })),
    sValidator(
      'json',
      type({
        attributes: type({
          'category?': type(
            "'analysis' | 'communication' | 'data' | 'hypothesis' | 'instrumentation' | 'methods and measures' | 'procedure' | 'project' | 'software' | 'other'",
          ).describe('The category of the registered node.'),
          'collection?': type('boolean').describe(
            'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
          ),
          'current_user_can_comment?': type('boolean').describe(
            'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
          ),
          'current_user_permissions?': type('string[]').describe(
            'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
          ),
          'date_created?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the registered node was created, as an iso8601 formatted timestamp.',
          ),
          'date_modified?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
          ),
          'date_registered?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which this registration was created, as an iso8601 formatted timestamp.',
          ),
          'date_withdrawn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
          ),
          'description?': type('string').describe('The description of the registered node.'),
          'embargo_end_date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
          ),
          'fork?': type('boolean').describe(
            'Whether or not this registration represents a fork of another node.',
          ),
          'node_license?': type('string').describe(
            'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
          ),
          'pending_embargo_approval?': type('boolean').describe(
            'Whether or not the embargo associated with this registration is pending approval from project administrators.',
          ),
          'pending_registration_approval?': type('boolean').describe(
            'Whether or not the registration is pending approval from project administrators.',
          ),
          'pending_withdrawal?': type('boolean').describe(
            'Whether or not the registration is pending approval for withdrawal from project administrators.',
          ),
          'preprint?': type('boolean').describe(
            'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
          ),
          'public?': type('boolean').describe(
            'Whether or not the registration is publicly visible.',
          ),
          'registered_meta?': type('string').describe(
            'A dictionary with supplemental registration questions and responses.',
          ),
          'registration?': type('boolean').describe(
            'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
          ),
          'registration_supplement?': type('string').describe(
            'The title of the registration schema this registration conforms to.',
          ),
          'tags?': type('string[]').describe(
            'A list of strings that describe the registered node.',
          ),
          'template_from?': type('string').describe(
            'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
          ),
          'title?': type('string').describe('The title of the registered node.'),
          'withdrawal_justification?': type('string').describe(
            'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
          ),
          'withdrawn?': type('boolean').describe(
            'Whether or not this registration has been withdrawn.',
          ),
        }).describe('The properties of the registration entity.'),
        id: type('string').describe('The unique identifier of the registration.'),
        links: type({
          'html?': type('string.url').describe("A link to the registration's page on the OSF."),
          'self?': type('string.url').describe(
            'A link to the canonical API endpoint of this registration.',
          ),
        }).describe('URLs to alternative representations of the registrations entity.'),
        relationships: type({
          'affiliated_institutions?': type('string').describe(
            'A link to the list of institutions this registration is affiliated with.',
          ),
          'children?': type('string').describe(
            "A link to the list of the registered node's children (components).",
          ),
          'citation?': type('string').describe(
            'A link to the citation details of this registration.',
          ),
          'comments?': type('string').describe(
            'A link to the list of comments on this registration.',
          ),
          'contributors?': type('string').describe(
            'A link to the list of contributors on this registration.',
          ),
          'files?': type('string').describe(
            'A link to the list of storage providers that have been enabled on this registration.',
          ),
          'forks?': type('string').describe(
            'A link to the list of nodes that are forks of this registration.',
          ),
          'identifiers?': type('string').describe(
            'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
          ),
          'linked_nodes?': type('string').describe(
            'A link to the list of nodes that are linked to this registration.',
          ),
          'logs?': type('string').describe(
            'A link to the list of log actions pertaining to this registration.',
          ),
          'node_links?': type('string').describe(
            'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
          ),
          'parent?': type('string').describe(
            'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
          ),
          'registered_by?': type('string').describe(
            'A link to the user that initiated this registration.',
          ),
          'registered_from?': type('string').describe(
            'A link to the node that this registration was registered from.',
          ),
          'registration_schema?': type('string').describe(
            'A link to the metaschema that this registration conforms to.',
          ),
          'root?': type('string').describe(
            'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
          ),
          'view_only_links?': type('string').describe(
            'A link to the list of view only links that have been created for this registration.',
          ),
          'wikis?': type('string').describe(
            'A link to the list of wiki pages for this registration.',
          ),
        }).describe(
          'URLs to other entities or entity collections that have a relationship to the registration entity.',
        ),
        type: type('string').describe(
          'The type identifier of the registration entity (`registrations`).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/identifiers/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/institutions/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/linked_nodes/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/logs/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/:link_id/',
    sValidator('param', type({ registration_id: 'string', link_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/wikis/',
    sValidator('param', type({ registration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
