import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const nodesHandler = new Hono()
  .get('/nodes/', (c) => { throw new Error('Not implemented') })
  .post(
    '/nodes/',
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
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
                ])
                .meta({
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                }),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the node.', readOnly: false })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
            })
            .meta({ description: 'The properties of the node entity.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              html: z
                .url()
                .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              draft_registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_from: z
                .string()
                .meta({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              license: z
                .string()
                .meta({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                })
                .exactOptional(),
              preprints: z
                .string()
                .meta({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                })
                .exactOptional(),
              registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_node: z
                .string()
                .meta({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the node entity (`nodes`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/:node_id/', sValidator('param', z.object({ node_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/nodes/:node_id/', sValidator('param', z.object({ node_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/nodes/:node_id/',
    sValidator('param', z.object({ node_id: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
          examples: [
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/:node_id/addons/', sValidator('param', z.object({ node_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/:node_id/addons/:provider/',
    sValidator('param', z.object({ node_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/addons/:provider/',
    sValidator('param', z.object({ node_id: z.string(), provider: z.string() })),
    sValidator(
      'json',
      z
        .object({})
        .meta({
          examples: [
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/:provider/folders/',
    sValidator('param', z.object({ node_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/children/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/children/',
    sValidator('param', z.object({ node_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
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
                ])
                .meta({
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                }),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the node.', readOnly: false })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
            })
            .meta({ description: 'The properties of the node entity.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              html: z
                .url()
                .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              draft_registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_from: z
                .string()
                .meta({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              license: z
                .string()
                .meta({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                })
                .exactOptional(),
              preprints: z
                .string()
                .meta({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                })
                .exactOptional(),
              registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_node: z
                .string()
                .meta({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the node entity (`nodes`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/:style_id/',
    sValidator('param', z.object({ style_id: z.string(), node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/comments/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/comments/',
    sValidator('param', z.object({ node_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              can_edit: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to edit this comment',
                  readOnly: true,
                })
                .exactOptional(),
              content: z
                .string()
                .meta({ description: 'The content of the comment.', readOnly: false })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the comment was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              deleted: z
                .boolean()
                .meta({ description: 'Whether or not the comment is deleted.', readOnly: true })
                .exactOptional(),
              has_children: z
                .boolean()
                .meta({ description: 'Whether or not the comment has replies.', readOnly: true })
                .exactOptional(),
              has_report: z
                .boolean()
                .meta({
                  description: 'Whether or not the comment the current user reported this as spam.',
                  readOnly: true,
                })
                .exactOptional(),
              is_abuse: z
                .boolean()
                .meta({
                  description: 'Whether or not the comment is flagged or confirmed spam.',
                  readOnly: true,
                })
                .exactOptional(),
              is_ham: z
                .boolean()
                .meta({
                  description: 'Whether or not an admin checked the legitimacy of this comment.',
                  readOnly: true,
                })
                .exactOptional(),
              modified: z
                .boolean()
                .meta({
                  description: 'Whether or not the comment has been edited.',
                  readOnly: true,
                })
                .exactOptional(),
              page: z
                .string()
                .meta({
                  description:
                    'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the comment entity.', readOnly: false })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'The identifier of the comment entity.', readOnly: true }),
          links: z
            .object({
              self: z
                .url()
                .meta({ description: 'A link to the detail page for the comment.', readOnly: true })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the comment entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              node: z
                .url()
                .meta({
                  description: 'A relationship to the node the comment is on.',
                  readOnly: true,
                })
                .exactOptional(),
              replies: z
                .url()
                .meta({
                  description: 'A relationship to the replies to the comment.',
                  readOnly: true,
                })
                .exactOptional(),
              reports: z
                .url()
                .meta({
                  description: 'A relationship to the reports connected to the comment.',
                  readOnly: true,
                })
                .exactOptional(),
              target: z
                .url()
                .meta({
                  description: 'A relationship to the target of the comment.',
                  readOnly: true,
                })
                .exactOptional(),
              user: z
                .url()
                .meta({
                  description: 'A relationship to the user who created the comment.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the comment entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the comment entity (`comments`).',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          examples: [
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/contributors/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/contributors/',
    sValidator('param', z.object({ node_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              bibliographic: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the contributor will be included in citations for the node. The default value is true.',
                  readOnly: false,
                })
                .exactOptional(),
              index: z
                .int()
                .meta({
                  description:
                    'The position of this contributor in the list of project contributors and in project citations.',
                  readOnly: false,
                })
                .exactOptional(),
              permission: z
                .enum(['read', 'write', 'admin'])
                .meta({
                  description:
                    "The permission level of the contributor. The default value is 'write'.",
                  readOnly: false,
                })
                .exactOptional(),
              unregistered_contributor: z
                .string()
                .meta({
                  description:
                    'The assigned name of the contributor if the contributor has not yet claimed their account.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the contributor entity.', readOnly: false })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description:
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
              readOnly: true,
            })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the the canonical API endpoint for the contributor.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the contributor entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              node: z
                .string()
                .meta({
                  description:
                    'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                  readOnly: true,
                }),
              user: z
                .string()
                .meta({
                  description:
                    "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                  readOnly: false,
                }),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the contributor entity.',
              readOnly: false,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the contributor entity (`contributors`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/contributors/:user_id/',
    sValidator('param', z.object({ node_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/contributors/:user_id/',
    sValidator('param', z.object({ node_id: z.string(), user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/contributors/:user_id/',
    sValidator('param', z.object({ node_id: z.string(), user_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              bibliographic: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the contributor will be included in citations for the node. The default value is true.',
                  readOnly: false,
                })
                .exactOptional(),
              index: z
                .int()
                .meta({
                  description:
                    'The position of this contributor in the list of project contributors and in project citations.',
                  readOnly: false,
                })
                .exactOptional(),
              permission: z
                .enum(['read', 'write', 'admin'])
                .meta({
                  description:
                    "The permission level of the contributor. The default value is 'write'.",
                  readOnly: false,
                })
                .exactOptional(),
              unregistered_contributor: z
                .string()
                .meta({
                  description:
                    'The assigned name of the contributor if the contributor has not yet claimed their account.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({ description: 'The properties of the contributor entity.', readOnly: false })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description:
                'The identifier of the contributor entity. Contributor identifiers have the form {node_id}-{user_id}.',
              readOnly: true,
            })
            .exactOptional(),
          links: z
            .object({
              self: z
                .url()
                .meta({
                  description: 'A link to the the canonical API endpoint for the contributor.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the contributor entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              node: z
                .string()
                .meta({
                  description:
                    'A relationship to the node that was created for the preprint, or from which the preprint was created.',
                  readOnly: true,
                }),
              user: z
                .string()
                .meta({
                  description:
                    "A relationship to the file that is designated as the preprint's primary file, or the manuscript of the preprint.",
                  readOnly: false,
                }),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the contributor entity.',
              readOnly: false,
            }),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the contributor entity (`contributors`).',
              readOnly: true,
            }),
        })
        .meta({
          examples: [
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/draft_registrations/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/draft_registrations/',
    sValidator('param', z.object({ node_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .string()
                .meta({ description: 'The category of the Draft Registration.', readOnly: false })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description: 'The current users permission level for the Draft Registration.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_initiated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_updated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({
                  description: 'The description of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              has_project: z
                .boolean()
                .meta({
                  description:
                    'This indicates whether a Draft Registration was branched from a project.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .object({
                  copyright_holders: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'A copyright holders for the license.',
                          readOnly: true,
                        }),
                    )
                    .meta({
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    })
                    .exactOptional(),
                  year: z
                    .int()
                    .meta({ description: 'The year the copyright was made.', readOnly: false })
                    .exactOptional(),
                })
                .exactOptional(),
              registration_metadata: z
                .object({})
                .meta({
                  description: 'This is a legacy format for `registration_responses`.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary of question IDs and responses from the registration schema.',
                  readOnly: false,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'The searchable tags of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the Draft Registration.', readOnly: false })
                .exactOptional(),
            })
            .meta({
              description: 'The properties of the Draft Registration entity.',
              readOnly: false,
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the draft registration entity.',
              readOnly: true,
            }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the draft registration's page on the OSF.",
                  readOnly: true,
                }),
            })
            .meta({
              description: 'URLs to alternative representations of the draft registration entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              branched_from: z
                .string()
                .meta({
                  description: 'A link to the node that this draft registration was created from.',
                  readOnly: true,
                })
                .exactOptional(),
              initiator: z
                .string()
                .meta({
                  description: 'A link to the user who initiated the draft registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description:
                    'A link to the detailed registration schema that this draft conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description:
                'The type identifier of the draft registration entity (`draft_registrations`).',
              readOnly: true,
            }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    sValidator('param', z.object({ node_id: z.string(), draft_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    sValidator('param', z.object({ node_id: z.string(), draft_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    sValidator('param', z.object({ node_id: z.string(), draft_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .string()
                .meta({ description: 'The category of the Draft Registration.', readOnly: false })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description: 'The current users permission level for the Draft Registration.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_initiated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was first initiated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              datetime_updated: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the draft registration was last updated, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({
                  description: 'The description of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              has_project: z
                .boolean()
                .meta({
                  description:
                    'This indicates whether a Draft Registration was branched from a project.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .object({
                  copyright_holders: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'A copyright holders for the license.',
                          readOnly: true,
                        }),
                    )
                    .meta({
                      description: 'A list of names of copyright holders for the license.',
                      readOnly: false,
                    })
                    .exactOptional(),
                  year: z
                    .int()
                    .meta({ description: 'The year the copyright was made.', readOnly: false })
                    .exactOptional(),
                })
                .exactOptional(),
              registration_metadata: z
                .object({})
                .meta({
                  description: 'This is a legacy format for `registration_responses`.',
                  readOnly: false,
                })
                .exactOptional(),
              registration_responses: z
                .object({})
                .meta({
                  description:
                    'A dictionary of question IDs and responses from the registration schema.',
                  readOnly: false,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description: 'The searchable tags of the Draft Registration.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the Draft Registration.', readOnly: false })
                .exactOptional(),
            })
            .meta({
              description: 'The properties of the Draft Registration entity.',
              readOnly: false,
            }),
          id: z
            .string()
            .meta({
              description: 'The unique identifier of the draft registration entity.',
              readOnly: true,
            }),
          links: z
            .object({
              html: z
                .url()
                .meta({
                  description: "A link to the draft registration's page on the OSF.",
                  readOnly: true,
                }),
            })
            .meta({
              description: 'URLs to alternative representations of the draft registration entity.',
              readOnly: true,
            }),
          relationships: z
            .object({
              branched_from: z
                .string()
                .meta({
                  description: 'A link to the node that this draft registration was created from.',
                  readOnly: true,
                })
                .exactOptional(),
              initiator: z
                .string()
                .meta({
                  description: 'A link to the user who initiated the draft registration.',
                  readOnly: true,
                })
                .exactOptional(),
              registration_schema: z
                .string()
                .meta({
                  description:
                    'A link to the detailed registration schema that this draft conforms to.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the draft registration entity.',
              readOnly: true,
            }),
          type: z
            .string()
            .meta({
              description:
                'The type identifier of the draft registration entity (`draft_registrations`).',
              readOnly: true,
            }),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/:node_id/files/', sValidator('param', z.object({ node_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/:node_id/files/providers/:provider/',
    sValidator('param', z.object({ node_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/',
    sValidator('param', z.object({ node_id: z.string(), provider: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/:path/',
    sValidator('param', z.object({ node_id: z.string(), provider: z.string(), path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/:node_id/forks/', sValidator('param', z.object({ node_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/nodes/:node_id/forks/',
    sValidator('param', z.object({ node_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          attributes: z
            .object({
              category: z
                .enum([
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
                ])
                .meta({
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                }),
              collection: z
                .boolean()
                .meta({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_can_comment: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                })
                .exactOptional(),
              current_user_permissions: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                })
                .exactOptional(),
              date_created: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'The description of the node.', readOnly: false })
                .exactOptional(),
              fork: z
                .boolean()
                .meta({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_date: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                })
                .exactOptional(),
              node_license: z
                .string()
                .meta({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
                })
                .exactOptional(),
              preprint: z
                .boolean()
                .meta({
                  description:
                    'Whether or not a preprint has been created from this node, or if this node was created for a preprint.',
                  readOnly: true,
                })
                .exactOptional(),
              public: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                })
                .exactOptional(),
              registration: z
                .boolean()
                .meta({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                })
                .exactOptional(),
              tags: z
                .array(z.string())
                .meta({
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                })
                .exactOptional(),
              template_from: z
                .string()
                .meta({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                })
                .exactOptional(),
              title: z.string().meta({ description: 'The title of the node.', readOnly: false }),
            })
            .meta({ description: 'The properties of the node entity.', readOnly: false }),
          id: z
            .string()
            .meta({ description: 'The unique identifier of the node entity.', readOnly: true })
            .exactOptional(),
          links: z
            .object({
              html: z
                .url()
                .meta({ description: "A link to the node's page on the OSF.", readOnly: true })
                .exactOptional(),
              self: z
                .url()
                .meta({
                  description: 'A link to the canonical API endpoint of this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description: 'URLs to alternative representations of the node entity.',
              readOnly: true,
            })
            .exactOptional(),
          relationships: z
            .object({
              affiliated_institutions: z
                .string()
                .meta({
                  description: 'A link to the list of institutions this node is affiliated with.',
                  readOnly: true,
                })
                .exactOptional(),
              children: z
                .string()
                .meta({
                  description: "A link to the list of this node's children (components).",
                  readOnly: true,
                })
                .exactOptional(),
              citation: z
                .string()
                .meta({
                  description: 'A link to the citation details of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              comments: z
                .string()
                .meta({
                  description: 'A link to the list of comments on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              contributors: z
                .string()
                .meta({
                  description: 'A link to the list of contributors on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              draft_registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                  readOnly: true,
                })
                .exactOptional(),
              files: z
                .string()
                .meta({
                  description:
                    'A link to the list of storage providers that have been enabled on this node.',
                  readOnly: true,
                })
                .exactOptional(),
              forked_from: z
                .string()
                .meta({
                  description:
                    'A link to the node which this node was forked from, if this node is a fork.',
                  readOnly: true,
                })
                .exactOptional(),
              forks: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are forks of this node.',
                  readOnly: true,
                })
                .exactOptional(),
              identifiers: z
                .string()
                .meta({
                  description:
                    'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                  readOnly: true,
                })
                .exactOptional(),
              license: z
                .string()
                .meta({
                  description: 'A link to the license that has been applied to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              linked_nodes: z
                .string()
                .meta({
                  description: 'A link to the list of nodes that are linked to the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              logs: z
                .string()
                .meta({
                  description: 'A link to the list of log actions pertaining to this node.',
                  readOnly: true,
                })
                .exactOptional(),
              node_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                  readOnly: true,
                })
                .exactOptional(),
              parent: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                  readOnly: true,
                })
                .exactOptional(),
              preprints: z
                .string()
                .meta({
                  description: 'A link to the list of preprints that this node relates to.',
                  readOnly: true,
                })
                .exactOptional(),
              registrations: z
                .string()
                .meta({
                  description:
                    'A link to the list of registrations that have been created from this node.',
                  readOnly: true,
                })
                .exactOptional(),
              root: z
                .string()
                .meta({
                  description:
                    'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                  readOnly: true,
                })
                .exactOptional(),
              template_node: z
                .string()
                .meta({
                  description:
                    'A link to the node that the current node was templated from, if the current node was created from a template.',
                  readOnly: true,
                })
                .exactOptional(),
              view_only_links: z
                .string()
                .meta({
                  description:
                    'A link to the list of view only links that have been created for this node.',
                  readOnly: true,
                })
                .exactOptional(),
              wikis: z
                .string()
                .meta({
                  description: 'A link to the list of wiki pages for this node.',
                  readOnly: true,
                })
                .exactOptional(),
            })
            .meta({
              description:
                'URLs to other entities or entity collections that have a relationship to the node entity.',
              readOnly: false,
            })
            .exactOptional(),
          type: z
            .string()
            .meta({
              description: 'The type identifier of the node entity (`nodes`).',
              readOnly: false,
            }),
        })
        .meta({
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/identifiers/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/institutions/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/linked_nodes/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/:node_id/logs/', sValidator('param', z.object({ node_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/:node_id/preprints/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/registrations/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/',
    sValidator('param', z.object({ node_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/:link_id/',
    sValidator('param', z.object({ node_id: z.string(), link_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/:node_id/wikis/', sValidator('param', z.object({ node_id: z.string() })), (c) => { throw new Error('Not implemented') })
