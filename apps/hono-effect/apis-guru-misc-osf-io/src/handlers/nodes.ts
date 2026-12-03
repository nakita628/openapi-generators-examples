import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const nodesHandler = new Hono()
  .get('/nodes/', (c) => { throw new Error('Not implemented') })
  .post(
    '/nodes/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Struct({
            category: Schema.Literals([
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
            ]).annotate({
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
            }),
            collection: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            current_user_can_comment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                readOnly: true,
              }),
            ),
            current_user_permissions: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              }),
            ),
            date_created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the node.',
                readOnly: false,
              }),
            ),
            fork: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this node represents a fork of another node.',
                readOnly: true,
              }),
            ),
            forked_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            node_license: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                readOnly: false,
              }),
            ),
            preprint: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              }),
            ),
            public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                readOnly: false,
              }),
            ),
            registration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings that describe this node, as entered by project contributors.',
                readOnly: false,
              }),
            ),
            template_from: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The unique ID of the node from which this node was templated, if this node was created from a template.',
                readOnly: false,
              }),
            ),
            title: Schema.String.annotate({
              description: 'The title of the node.',
              readOnly: false,
            }),
          }).annotate({ description: 'The properties of the node entity.', readOnly: false }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the node entity.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              html: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: "A link to the node's page on the OSF.",
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            }),
          ),
          relationships: Schema.optionalKey(
            Schema.Struct({
              affiliated_institutions: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                }),
              ),
              children: Schema.optionalKey(
                Schema.String.annotate({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                }),
              ),
              citation: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                }),
              ),
              comments: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                }),
              ),
              contributors: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                }),
              ),
              draft_registrations: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                }),
              ),
              files: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                }),
              ),
              forked_from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                }),
              ),
              forks: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                }),
              ),
              identifiers: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                }),
              ),
              license: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                }),
              ),
              linked_nodes: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                }),
              ),
              logs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                }),
              ),
              node_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                }),
              ),
              parent: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                }),
              ),
              preprints: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                }),
              ),
              registrations: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                }),
              ),
              root: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                }),
              ),
              template_node: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                }),
              ),
              view_only_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                }),
              ),
              wikis: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            }),
          ),
          type: Schema.String.annotate({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: {
                  description: 'An updated abstract.',
                  public: true,
                  tags: ['cancer biology', 'reproducibility'],
                },
                id: '{node_id}',
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/:provider/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, provider: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/addons/:provider/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, provider: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: {
                  external_account_id: '{account_id}',
                  folder_id: '{folder_id}',
                  folder_path: '{folder_path}',
                  label: '{label}',
                  url: '{url}',
                },
                id: '{provider}',
                type: 'node_addons',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/:provider/folders/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, provider: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/children/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/children/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Struct({
            category: Schema.Literals([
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
            ]).annotate({
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
            }),
            collection: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            current_user_can_comment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                readOnly: true,
              }),
            ),
            current_user_permissions: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              }),
            ),
            date_created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the node.',
                readOnly: false,
              }),
            ),
            fork: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this node represents a fork of another node.',
                readOnly: true,
              }),
            ),
            forked_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            node_license: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                readOnly: false,
              }),
            ),
            preprint: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              }),
            ),
            public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                readOnly: false,
              }),
            ),
            registration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings that describe this node, as entered by project contributors.',
                readOnly: false,
              }),
            ),
            template_from: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The unique ID of the node from which this node was templated, if this node was created from a template.',
                readOnly: false,
              }),
            ),
            title: Schema.String.annotate({
              description: 'The title of the node.',
              readOnly: false,
            }),
          }).annotate({ description: 'The properties of the node entity.', readOnly: false }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the node entity.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              html: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: "A link to the node's page on the OSF.",
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            }),
          ),
          relationships: Schema.optionalKey(
            Schema.Struct({
              affiliated_institutions: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                }),
              ),
              children: Schema.optionalKey(
                Schema.String.annotate({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                }),
              ),
              citation: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                }),
              ),
              comments: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                }),
              ),
              contributors: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                }),
              ),
              draft_registrations: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                }),
              ),
              files: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                }),
              ),
              forked_from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                }),
              ),
              forks: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                }),
              ),
              identifiers: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                }),
              ),
              license: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                }),
              ),
              linked_nodes: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                }),
              ),
              logs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                }),
              ),
              node_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                }),
              ),
              parent: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                }),
              ),
              preprints: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                }),
              ),
              registrations: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                }),
              ),
              root: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                }),
              ),
              template_node: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                }),
              ),
              view_only_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                }),
              ),
              wikis: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            }),
          ),
          type: Schema.String.annotate({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/:style_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ style_id: Schema.String, node_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/comments/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/comments/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.optionalKey(
            Schema.Struct({
              can_edit: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether or not the current user has permission to edit this comment',
                  readOnly: true,
                }),
              ),
              content: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The content of the comment.',
                  readOnly: false,
                }),
              ),
              date_created: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the comment was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              deleted: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the comment is deleted.',
                  readOnly: true,
                }),
              ),
              has_children: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the comment has replies.',
                  readOnly: true,
                }),
              ),
              has_report: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the comment the current user reported this as spam.',
                  readOnly: true,
                }),
              ),
              is_abuse: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the comment is flagged or confirmed spam.',
                  readOnly: true,
                }),
              ),
              is_ham: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not an admin checked the legitimacy of this comment.',
                  readOnly: true,
                }),
              ),
              modified: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the comment has been edited.',
                  readOnly: true,
                }),
              ),
              page: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                  readOnly: true,
                }),
              ),
            }).annotate({ description: 'The properties of the comment entity.', readOnly: false }),
          ),
          id: Schema.String.annotate({
            description: 'The identifier of the comment entity.',
            readOnly: true,
          }),
          links: Schema.optionalKey(
            Schema.Struct({
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the detail page for the comment.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the comment entity.',
              readOnly: true,
            }),
          ),
          relationships: Schema.optionalKey(
            Schema.Struct({
              node: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A relationship to the node the comment is on.',
                  readOnly: true,
                }),
              ),
              replies: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A relationship to the replies to the comment.',
                  readOnly: true,
                }),
              ),
              reports: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A relationship to the reports connected to the comment.',
                  readOnly: true,
                }),
              ),
              target: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A relationship to the target of the comment.',
                  readOnly: true,
                }),
              ),
              user: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A relationship to the user who created the comment.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description:
                'URLs to other entities or entity collections that have a relationship to the comment entity.',
              readOnly: false,
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type identifier of the comment entity (`comments`).',
              readOnly: true,
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: { content: 'comment content' },
                relationships: { target: { data: { id: '{target_id}', type: '{target_type}' } } },
                type: 'comments',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/contributors/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/contributors/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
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
    '/nodes/:node_id/contributors/:user_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, user_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/contributors/:user_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, user_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/contributors/:user_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, user_id: Schema.String })),
    ),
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
    '/nodes/:node_id/draft_registrations/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/draft_registrations/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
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
    '/nodes/:node_id/draft_registrations/:draft_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, draft_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, draft_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, draft_id: Schema.String })),
    ),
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
    '/nodes/:node_id/files/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/providers/:provider/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, provider: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, provider: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/:path/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ node_id: Schema.String, provider: Schema.String, path: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/forks/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/forks/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributes: Schema.Struct({
            category: Schema.Literals([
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
            ]).annotate({
              description: 'The category of the node, as selected by project contributors.',
              readOnly: false,
            }),
            collection: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            current_user_can_comment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                readOnly: true,
              }),
            ),
            current_user_permissions: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                readOnly: true,
              }),
            ),
            date_created: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            date_modified: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the node.',
                readOnly: false,
              }),
            ),
            fork: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not this node represents a fork of another node.',
                readOnly: true,
              }),
            ),
            forked_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                readOnly: true,
              }),
            ),
            node_license: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                readOnly: false,
              }),
            ),
            preprint: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                readOnly: true,
              }),
            ),
            public: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                readOnly: false,
              }),
            ),
            registration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                readOnly: true,
              }),
            ),
            tags: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list of strings that describe this node, as entered by project contributors.',
                readOnly: false,
              }),
            ),
            template_from: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The unique ID of the node from which this node was templated, if this node was created from a template.',
                readOnly: false,
              }),
            ),
            title: Schema.String.annotate({
              description: 'The title of the node.',
              readOnly: false,
            }),
          }).annotate({ description: 'The properties of the node entity.', readOnly: false }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the node entity.',
              readOnly: true,
            }),
          ),
          links: Schema.optionalKey(
            Schema.Struct({
              html: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: "A link to the node's page on the OSF.",
                  readOnly: true,
                }),
              ),
              self: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            }),
          ),
          relationships: Schema.optionalKey(
            Schema.Struct({
              affiliated_institutions: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                }),
              ),
              children: Schema.optionalKey(
                Schema.String.annotate({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                }),
              ),
              citation: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                }),
              ),
              comments: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                }),
              ),
              contributors: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                }),
              ),
              draft_registrations: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                }),
              ),
              files: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                }),
              ),
              forked_from: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                }),
              ),
              forks: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                }),
              ),
              identifiers: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                }),
              ),
              license: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                }),
              ),
              linked_nodes: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                }),
              ),
              logs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                }),
              ),
              node_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                }),
              ),
              parent: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                }),
              ),
              preprints: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                }),
              ),
              registrations: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                }),
              ),
              root: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                }),
              ),
              template_node: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                }),
              ),
              view_only_links: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                }),
              ),
              wikis: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                }),
              ),
            }).annotate({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            }),
          ),
          type: Schema.String.annotate({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/identifiers/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/institutions/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/linked_nodes/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/logs/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/preprints/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/registrations/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/:link_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String, link_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/wikis/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ node_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
