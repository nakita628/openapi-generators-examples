import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const registrationsHandler = new Hono()
  .get('/registrations/', (c) => { throw new Error('Not implemented') })
  .get(
    '/registrations/:registration_id/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registrations/:registration_id/',
    sValidator('param', v.object({ registration_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                category: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The category of the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                collection: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                current_user_can_comment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                current_user_permissions: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_created: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_modified: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_registered: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_withdrawn: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                embargo_end_date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                fork: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this registration represents a fork of another node.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                node_license: v.pipe(
                  v.string(),
                  v.description(
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                pending_embargo_approval: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                pending_registration_approval: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the registration is pending approval from project administrators.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                pending_withdrawal: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                preprint: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                public: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the registration is publicly visible.'),
                  v.metadata({ readOnly: false }),
                ),
                registered_meta: v.pipe(
                  v.string(),
                  v.description(
                    'A dictionary with supplemental registration questions and responses.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                registration: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                registration_supplement: v.pipe(
                  v.string(),
                  v.description(
                    'The title of the registration schema this registration conforms to.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                tags: v.pipe(
                  v.array(v.string()),
                  v.description('A list of strings that describe the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                template_from: v.pipe(
                  v.string(),
                  v.description(
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                title: v.pipe(
                  v.string(),
                  v.description('The title of the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                withdrawal_justification: v.pipe(
                  v.string(),
                  v.description(
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                withdrawn: v.pipe(
                  v.boolean(),
                  v.description('Whether or not this registration has been withdrawn.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('The properties of the registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the registration.'),
            v.metadata({ readOnly: true }),
          ),
          links: v.pipe(
            v.partial(
              v.object({
                html: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("A link to the registration's page on the OSF."),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('A link to the canonical API endpoint of this registration.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('URLs to alternative representations of the registrations entity.'),
            v.metadata({ readOnly: true }),
          ),
          relationships: v.pipe(
            v.partial(
              v.object({
                affiliated_institutions: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of institutions this registration is affiliated with.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                children: v.pipe(
                  v.string(),
                  v.description(
                    "A link to the list of the registered node's children (components).",
                  ),
                  v.metadata({ readOnly: true }),
                ),
                citation: v.pipe(
                  v.string(),
                  v.description('A link to the citation details of this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                comments: v.pipe(
                  v.string(),
                  v.description('A link to the list of comments on this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                contributors: v.pipe(
                  v.string(),
                  v.description('A link to the list of contributors on this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                files: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of storage providers that have been enabled on this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                forks: v.pipe(
                  v.string(),
                  v.description('A link to the list of nodes that are forks of this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                identifiers: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                linked_nodes: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of nodes that are linked to this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                logs: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of log actions pertaining to this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                node_links: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                parent: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                registered_by: v.pipe(
                  v.string(),
                  v.description('A link to the user that initiated this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                registered_from: v.pipe(
                  v.string(),
                  v.description('A link to the node that this registration was registered from.'),
                  v.metadata({ readOnly: true }),
                ),
                registration_schema: v.pipe(
                  v.string(),
                  v.description('A link to the metaschema that this registration conforms to.'),
                  v.metadata({ readOnly: true }),
                ),
                root: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                view_only_links: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of view only links that have been created for this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                wikis: v.pipe(
                  v.string(),
                  v.description('A link to the list of wiki pages for this registration.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            ),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the registration entity (`registrations`).'),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/children/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/citations/:citation_id/',
    sValidator('param', v.object({ registration_id: v.string(), citation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/comments/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/contributors/:user_id/',
    sValidator('param', v.object({ registration_id: v.string(), user_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/',
    sValidator('param', v.object({ registration_id: v.string(), provider: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/files/:provider/:path/',
    sValidator(
      'param',
      v.object({ registration_id: v.string(), provider: v.string(), path: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/forks/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registrations/:registration_id/forks/',
    sValidator('param', v.object({ registration_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          attributes: v.pipe(
            v.partial(
              v.object({
                category: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The category of the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                collection: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this registration represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                current_user_can_comment: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the current user has permission to post comments on this registration. Comments on registrations can be set to allow all users to comment or restricted to only contributors.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                current_user_permissions: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'A list of strings representing the permissions for the current user on this registration. Valid permissions are "admin", "read", and "write".',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_created: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the registered node was created, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_modified: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the registered node was last modified, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_registered: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which this registration was created, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                date_withdrawn: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which this registration was withdrawn, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                embargo_end_date: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description(
                    'The time at which the embargo on this registration will be lifted and the registration will become public, as an iso8601 formatted timestamp.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                fork: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this registration represents a fork of another node.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                node_license: v.pipe(
                  v.string(),
                  v.description(
                    'A dictionary containing the metadata (copyright year and holder) associated with the registered node license (required for certain license types).',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                pending_embargo_approval: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the embargo associated with this registration is pending approval from project administrators.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                pending_registration_approval: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the registration is pending approval from project administrators.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                pending_withdrawal: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the registration is pending approval for withdrawal from project administrators.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                preprint: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                public: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the registration is publicly visible.'),
                  v.metadata({ readOnly: false }),
                ),
                registered_meta: v.pipe(
                  v.string(),
                  v.description(
                    'A dictionary with supplemental registration questions and responses.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                registration: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not this is a registration. This value should always be `true`. This field may be deprecated in future versions.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                registration_supplement: v.pipe(
                  v.string(),
                  v.description(
                    'The title of the registration schema this registration conforms to.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                tags: v.pipe(
                  v.array(v.string()),
                  v.description('A list of strings that describe the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                template_from: v.pipe(
                  v.string(),
                  v.description(
                    'The unique ID of the node from which the registered node was templated, if the registered node was created from a template.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                title: v.pipe(
                  v.string(),
                  v.description('The title of the registered node.'),
                  v.metadata({ readOnly: true }),
                ),
                withdrawal_justification: v.pipe(
                  v.string(),
                  v.description(
                    'The reasoning for why this registration was withdrawn, as entered by the administrator that initiated the withdrawal.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                withdrawn: v.pipe(
                  v.boolean(),
                  v.description('Whether or not this registration has been withdrawn.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('The properties of the registration entity.'),
            v.metadata({ readOnly: true }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the registration.'),
            v.metadata({ readOnly: true }),
          ),
          links: v.pipe(
            v.partial(
              v.object({
                html: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description("A link to the registration's page on the OSF."),
                  v.metadata({ readOnly: true }),
                ),
                self: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('A link to the canonical API endpoint of this registration.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description('URLs to alternative representations of the registrations entity.'),
            v.metadata({ readOnly: true }),
          ),
          relationships: v.pipe(
            v.partial(
              v.object({
                affiliated_institutions: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of institutions this registration is affiliated with.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                children: v.pipe(
                  v.string(),
                  v.description(
                    "A link to the list of the registered node's children (components).",
                  ),
                  v.metadata({ readOnly: true }),
                ),
                citation: v.pipe(
                  v.string(),
                  v.description('A link to the citation details of this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                comments: v.pipe(
                  v.string(),
                  v.description('A link to the list of comments on this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                contributors: v.pipe(
                  v.string(),
                  v.description('A link to the list of contributors on this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                files: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of storage providers that have been enabled on this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                forks: v.pipe(
                  v.string(),
                  v.description('A link to the list of nodes that are forks of this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                identifiers: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of identifiers for this registration (i.e. ARK and DOI identifiers).',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                linked_nodes: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of nodes that are linked to this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                logs: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of log actions pertaining to this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                node_links: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of nodes that are linked to this registration. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                parent: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that is the direct parent of the current registration, if the current registration is a child registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                registered_by: v.pipe(
                  v.string(),
                  v.description('A link to the user that initiated this registration.'),
                  v.metadata({ readOnly: true }),
                ),
                registered_from: v.pipe(
                  v.string(),
                  v.description('A link to the node that this registration was registered from.'),
                  v.metadata({ readOnly: true }),
                ),
                registration_schema: v.pipe(
                  v.string(),
                  v.description('A link to the metaschema that this registration conforms to.'),
                  v.metadata({ readOnly: true }),
                ),
                root: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the node that is the top-level parent of the current registration. If the current registration is the top-level node, the root is the current registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                view_only_links: v.pipe(
                  v.string(),
                  v.description(
                    'A link to the list of view only links that have been created for this registration.',
                  ),
                  v.metadata({ readOnly: true }),
                ),
                wikis: v.pipe(
                  v.string(),
                  v.description('A link to the list of wiki pages for this registration.'),
                  v.metadata({ readOnly: true }),
                ),
              }),
            ),
            v.description(
              'URLs to other entities or entity collections that have a relationship to the registration entity.',
            ),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The type identifier of the registration entity (`registrations`).'),
            v.metadata({ readOnly: true }),
          ),
        }),
        v.metadata({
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/identifiers/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/institutions/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/linked_nodes/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/logs/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/view_only_links/:link_id/',
    sValidator('param', v.object({ registration_id: v.string(), link_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registrations/:registration_id/wikis/',
    sValidator('param', v.object({ registration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
