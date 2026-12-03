import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const nodesHandler = new Hono()
  .get('/nodes/', (c) => { throw new Error('Not implemented') })
  .post(
    '/nodes/',
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              category: Type.Union(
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
                {
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                },
              ),
              collection: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              current_user_can_comment: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                }),
              ),
              current_user_permissions: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                }),
              ),
              date_created: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Type.Optional(
                Type.String({ description: 'The description of the node.', readOnly: false }),
              ),
              fork: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                }),
              ),
              forked_date: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              node_license: Type.Optional(
                Type.String({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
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
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                }),
              ),
              registration: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              tags: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                }),
              ),
              template_from: Type.Optional(
                Type.String({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                }),
              ),
              title: Type.String({ description: 'The title of the node.', readOnly: false }),
            },
            { description: 'The properties of the node entity.', readOnly: false },
          ),
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier of the node entity.',
              readOnly: true,
            }),
          ),
          links: Type.Optional(
            Type.Object(
              {
                html: Type.Optional(
                  Type.String({
                    description: "A link to the node's page on the OSF.",
                    readOnly: true,
                  }),
                ),
                self: Type.Optional(
                  Type.String({
                    description: 'A link to the canonical API endpoint of this node.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description: 'URLs to alternative representations of the node entity.',
                readOnly: true,
              },
            ),
          ),
          relationships: Type.Optional(
            Type.Object(
              {
                affiliated_institutions: Type.Optional(
                  Type.String({
                    description: 'A link to the list of institutions this node is affiliated with.',
                    readOnly: true,
                  }),
                ),
                children: Type.Optional(
                  Type.String({
                    description: "A link to the list of this node's children (components).",
                    readOnly: true,
                  }),
                ),
                citation: Type.Optional(
                  Type.String({
                    description: 'A link to the citation details of this node.',
                    readOnly: true,
                  }),
                ),
                comments: Type.Optional(
                  Type.String({
                    description: 'A link to the list of comments on this node.',
                    readOnly: true,
                  }),
                ),
                contributors: Type.Optional(
                  Type.String({
                    description: 'A link to the list of contributors on this node.',
                    readOnly: true,
                  }),
                ),
                draft_registrations: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                    readOnly: true,
                  }),
                ),
                files: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of storage providers that have been enabled on this node.',
                    readOnly: true,
                  }),
                ),
                forked_from: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node which this node was forked from, if this node is a fork.',
                    readOnly: true,
                  }),
                ),
                forks: Type.Optional(
                  Type.String({
                    description: 'A link to the list of nodes that are forks of this node.',
                    readOnly: true,
                  }),
                ),
                identifiers: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                    readOnly: true,
                  }),
                ),
                license: Type.Optional(
                  Type.String({
                    description: 'A link to the license that has been applied to this node.',
                    readOnly: true,
                  }),
                ),
                linked_nodes: Type.Optional(
                  Type.String({
                    description: 'A link to the list of nodes that are linked to the current node.',
                    readOnly: true,
                  }),
                ),
                logs: Type.Optional(
                  Type.String({
                    description: 'A link to the list of log actions pertaining to this node.',
                    readOnly: true,
                  }),
                ),
                node_links: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                    readOnly: true,
                  }),
                ),
                parent: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                    readOnly: true,
                  }),
                ),
                preprints: Type.Optional(
                  Type.String({
                    description: 'A link to the list of preprints that this node relates to.',
                    readOnly: true,
                  }),
                ),
                registrations: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of registrations that have been created from this node.',
                    readOnly: true,
                  }),
                ),
                root: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                    readOnly: true,
                  }),
                ),
                template_node: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that the current node was templated from, if the current node was created from a template.',
                    readOnly: true,
                  }),
                ),
                view_only_links: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of view only links that have been created for this node.',
                    readOnly: true,
                  }),
                ),
                wikis: Type.Optional(
                  Type.String({
                    description: 'A link to the list of wiki pages for this node.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description:
                  'URLs to other entities or entity collections that have a relationship to the node entity.',
                readOnly: false,
              },
            ),
          ),
          type: Type.String({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/:node_id/', tbValidator('param', Type.Object({ node_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/nodes/:node_id/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {},
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/:provider/',
    tbValidator('param', Type.Object({ node_id: Type.String(), provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/addons/:provider/',
    tbValidator('param', Type.Object({ node_id: Type.String(), provider: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {},
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/addons/:provider/folders/',
    tbValidator('param', Type.Object({ node_id: Type.String(), provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/children/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/children/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              category: Type.Union(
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
                {
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                },
              ),
              collection: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              current_user_can_comment: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                }),
              ),
              current_user_permissions: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                }),
              ),
              date_created: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Type.Optional(
                Type.String({ description: 'The description of the node.', readOnly: false }),
              ),
              fork: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                }),
              ),
              forked_date: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              node_license: Type.Optional(
                Type.String({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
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
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                }),
              ),
              registration: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              tags: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                }),
              ),
              template_from: Type.Optional(
                Type.String({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                }),
              ),
              title: Type.String({ description: 'The title of the node.', readOnly: false }),
            },
            { description: 'The properties of the node entity.', readOnly: false },
          ),
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier of the node entity.',
              readOnly: true,
            }),
          ),
          links: Type.Optional(
            Type.Object(
              {
                html: Type.Optional(
                  Type.String({
                    description: "A link to the node's page on the OSF.",
                    readOnly: true,
                  }),
                ),
                self: Type.Optional(
                  Type.String({
                    description: 'A link to the canonical API endpoint of this node.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description: 'URLs to alternative representations of the node entity.',
                readOnly: true,
              },
            ),
          ),
          relationships: Type.Optional(
            Type.Object(
              {
                affiliated_institutions: Type.Optional(
                  Type.String({
                    description: 'A link to the list of institutions this node is affiliated with.',
                    readOnly: true,
                  }),
                ),
                children: Type.Optional(
                  Type.String({
                    description: "A link to the list of this node's children (components).",
                    readOnly: true,
                  }),
                ),
                citation: Type.Optional(
                  Type.String({
                    description: 'A link to the citation details of this node.',
                    readOnly: true,
                  }),
                ),
                comments: Type.Optional(
                  Type.String({
                    description: 'A link to the list of comments on this node.',
                    readOnly: true,
                  }),
                ),
                contributors: Type.Optional(
                  Type.String({
                    description: 'A link to the list of contributors on this node.',
                    readOnly: true,
                  }),
                ),
                draft_registrations: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                    readOnly: true,
                  }),
                ),
                files: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of storage providers that have been enabled on this node.',
                    readOnly: true,
                  }),
                ),
                forked_from: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node which this node was forked from, if this node is a fork.',
                    readOnly: true,
                  }),
                ),
                forks: Type.Optional(
                  Type.String({
                    description: 'A link to the list of nodes that are forks of this node.',
                    readOnly: true,
                  }),
                ),
                identifiers: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                    readOnly: true,
                  }),
                ),
                license: Type.Optional(
                  Type.String({
                    description: 'A link to the license that has been applied to this node.',
                    readOnly: true,
                  }),
                ),
                linked_nodes: Type.Optional(
                  Type.String({
                    description: 'A link to the list of nodes that are linked to the current node.',
                    readOnly: true,
                  }),
                ),
                logs: Type.Optional(
                  Type.String({
                    description: 'A link to the list of log actions pertaining to this node.',
                    readOnly: true,
                  }),
                ),
                node_links: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                    readOnly: true,
                  }),
                ),
                parent: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                    readOnly: true,
                  }),
                ),
                preprints: Type.Optional(
                  Type.String({
                    description: 'A link to the list of preprints that this node relates to.',
                    readOnly: true,
                  }),
                ),
                registrations: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of registrations that have been created from this node.',
                    readOnly: true,
                  }),
                ),
                root: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                    readOnly: true,
                  }),
                ),
                template_node: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that the current node was templated from, if the current node was created from a template.',
                    readOnly: true,
                  }),
                ),
                view_only_links: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of view only links that have been created for this node.',
                    readOnly: true,
                  }),
                ),
                wikis: Type.Optional(
                  Type.String({
                    description: 'A link to the list of wiki pages for this node.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description:
                  'URLs to other entities or entity collections that have a relationship to the node entity.',
                readOnly: false,
              },
            ),
          ),
          type: Type.String({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/citation/:style_id/',
    tbValidator('param', Type.Object({ style_id: Type.String(), node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/comments/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/comments/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Optional(
            Type.Object(
              {
                can_edit: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not the current user has permission to edit this comment',
                    readOnly: true,
                  }),
                ),
                content: Type.Optional(
                  Type.String({ description: 'The content of the comment.', readOnly: false }),
                ),
                date_created: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The time at which the comment was created, as an iso8601 formatted timestamp.',
                    readOnly: true,
                  }),
                ),
                date_modified: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description:
                      'The time at which the comment was last modified, as an iso8601 formatted timestamp.',
                    readOnly: true,
                  }),
                ),
                deleted: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the comment is deleted.',
                    readOnly: true,
                  }),
                ),
                has_children: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the comment has replies.',
                    readOnly: true,
                  }),
                ),
                has_report: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether or not the comment the current user reported this as spam.',
                    readOnly: true,
                  }),
                ),
                is_abuse: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the comment is flagged or confirmed spam.',
                    readOnly: true,
                  }),
                ),
                is_ham: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not an admin checked the legitimacy of this comment.',
                    readOnly: true,
                  }),
                ),
                modified: Type.Optional(
                  Type.Boolean({
                    description: 'Whether or not the comment has been edited.',
                    readOnly: true,
                  }),
                ),
                page: Type.Optional(
                  Type.String({
                    description:
                      'The page type the comment is on, e.g. `node`, `registration`, `wiki`, `files`.',
                    readOnly: true,
                  }),
                ),
              },
              { description: 'The properties of the comment entity.', readOnly: false },
            ),
          ),
          id: Type.String({ description: 'The identifier of the comment entity.', readOnly: true }),
          links: Type.Optional(
            Type.Object(
              {
                self: Type.Optional(
                  Type.String({
                    description: 'A link to the detail page for the comment.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description: 'URLs to alternative representations of the comment entity.',
                readOnly: true,
              },
            ),
          ),
          relationships: Type.Optional(
            Type.Object(
              {
                node: Type.Optional(
                  Type.String({
                    description: 'A relationship to the node the comment is on.',
                    readOnly: true,
                  }),
                ),
                replies: Type.Optional(
                  Type.String({
                    description: 'A relationship to the replies to the comment.',
                    readOnly: true,
                  }),
                ),
                reports: Type.Optional(
                  Type.String({
                    description: 'A relationship to the reports connected to the comment.',
                    readOnly: true,
                  }),
                ),
                target: Type.Optional(
                  Type.String({
                    description: 'A relationship to the target of the comment.',
                    readOnly: true,
                  }),
                ),
                user: Type.Optional(
                  Type.String({
                    description: 'A relationship to the user who created the comment.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description:
                  'URLs to other entities or entity collections that have a relationship to the comment entity.',
                readOnly: false,
              },
            ),
          ),
          type: Type.Optional(
            Type.String({
              description: 'The type identifier of the comment entity (`comments`).',
              readOnly: true,
            }),
          ),
        },
        {
          examples: [
            {
              data: {
                attributes: { content: 'comment content' },
                relationships: { target: { data: { id: '{target_id}', type: '{target_type}' } } },
                type: 'comments',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/contributors/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/contributors/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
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
    '/nodes/:node_id/contributors/:user_id/',
    tbValidator('param', Type.Object({ node_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/contributors/:user_id/',
    tbValidator('param', Type.Object({ node_id: Type.String(), user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/contributors/:user_id/',
    tbValidator('param', Type.Object({ node_id: Type.String(), user_id: Type.String() })),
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
    '/nodes/:node_id/draft_registrations/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/draft_registrations/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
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
    '/nodes/:node_id/draft_registrations/:draft_id/',
    tbValidator('param', Type.Object({ node_id: Type.String(), draft_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    tbValidator('param', Type.Object({ node_id: Type.String(), draft_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/nodes/:node_id/draft_registrations/:draft_id/',
    tbValidator('param', Type.Object({ node_id: Type.String(), draft_id: Type.String() })),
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
    '/nodes/:node_id/files/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/providers/:provider/',
    tbValidator('param', Type.Object({ node_id: Type.String(), provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/',
    tbValidator('param', Type.Object({ node_id: Type.String(), provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/files/:provider/:path/',
    tbValidator(
      'param',
      Type.Object({ node_id: Type.String(), provider: Type.String(), path: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/forks/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:node_id/forks/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          attributes: Type.Object(
            {
              category: Type.Union(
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
                {
                  description: 'The category of the node, as selected by project contributors.',
                  readOnly: false,
                },
              ),
              collection: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not this node represents a collection. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              current_user_can_comment: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the current user has permission to post comments on this node. Comments on nodes can be set to allow all users to comment (if public) or restricted to only allow comments from contributors.',
                  readOnly: true,
                }),
              ),
              current_user_permissions: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings representing the permissions for the current user on this node. Valid permissions are "admin", "read", and "write".',
                  readOnly: true,
                }),
              ),
              date_created: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              date_modified: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'The time at which the node was last modified, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              description: Type.Optional(
                Type.String({ description: 'The description of the node.', readOnly: false }),
              ),
              fork: Type.Optional(
                Type.Boolean({
                  description: 'Whether or not this node represents a fork of another node.',
                  readOnly: true,
                }),
              ),
              forked_date: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'If this node is a fork of another node, the time at which the node was created, as an iso8601 formatted timestamp.',
                  readOnly: true,
                }),
              ),
              node_license: Type.Optional(
                Type.String({
                  description:
                    'A dictionary containing the metadata (copyright year and holder) associated with the node license (required for certain license types).',
                  readOnly: false,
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
                  description:
                    'Whether or not the node is publicly visible. This field is only editable by project administrators.',
                  readOnly: false,
                }),
              ),
              registration: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether or not the node represents a registration. This value should always be `false`. This field may be deprecated in future versions.',
                  readOnly: true,
                }),
              ),
              tags: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list of strings that describe this node, as entered by project contributors.',
                  readOnly: false,
                }),
              ),
              template_from: Type.Optional(
                Type.String({
                  description:
                    'The unique ID of the node from which this node was templated, if this node was created from a template.',
                  readOnly: false,
                }),
              ),
              title: Type.String({ description: 'The title of the node.', readOnly: false }),
            },
            { description: 'The properties of the node entity.', readOnly: false },
          ),
          id: Type.Optional(
            Type.String({
              description: 'The unique identifier of the node entity.',
              readOnly: true,
            }),
          ),
          links: Type.Optional(
            Type.Object(
              {
                html: Type.Optional(
                  Type.String({
                    description: "A link to the node's page on the OSF.",
                    readOnly: true,
                  }),
                ),
                self: Type.Optional(
                  Type.String({
                    description: 'A link to the canonical API endpoint of this node.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description: 'URLs to alternative representations of the node entity.',
                readOnly: true,
              },
            ),
          ),
          relationships: Type.Optional(
            Type.Object(
              {
                affiliated_institutions: Type.Optional(
                  Type.String({
                    description: 'A link to the list of institutions this node is affiliated with.',
                    readOnly: true,
                  }),
                ),
                children: Type.Optional(
                  Type.String({
                    description: "A link to the list of this node's children (components).",
                    readOnly: true,
                  }),
                ),
                citation: Type.Optional(
                  Type.String({
                    description: 'A link to the citation details of this node.',
                    readOnly: true,
                  }),
                ),
                comments: Type.Optional(
                  Type.String({
                    description: 'A link to the list of comments on this node.',
                    readOnly: true,
                  }),
                ),
                contributors: Type.Optional(
                  Type.String({
                    description: 'A link to the list of contributors on this node.',
                    readOnly: true,
                  }),
                ),
                draft_registrations: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of registrations that have been initiated from this node and are still in a draft state.',
                    readOnly: true,
                  }),
                ),
                files: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of storage providers that have been enabled on this node.',
                    readOnly: true,
                  }),
                ),
                forked_from: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node which this node was forked from, if this node is a fork.',
                    readOnly: true,
                  }),
                ),
                forks: Type.Optional(
                  Type.String({
                    description: 'A link to the list of nodes that are forks of this node.',
                    readOnly: true,
                  }),
                ),
                identifiers: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of identifiers for this node (i.e. ARK and DOI identifiers).',
                    readOnly: true,
                  }),
                ),
                license: Type.Optional(
                  Type.String({
                    description: 'A link to the license that has been applied to this node.',
                    readOnly: true,
                  }),
                ),
                linked_nodes: Type.Optional(
                  Type.String({
                    description: 'A link to the list of nodes that are linked to the current node.',
                    readOnly: true,
                  }),
                ),
                logs: Type.Optional(
                  Type.String({
                    description: 'A link to the list of log actions pertaining to this node.',
                    readOnly: true,
                  }),
                ),
                node_links: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of nodes that are linked to the current node. This field is deprecated as of verson 2.1; use the linked_nodes link instead.',
                    readOnly: true,
                  }),
                ),
                parent: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that is the direct parent of the current node, if the current node is a child node.',
                    readOnly: true,
                  }),
                ),
                preprints: Type.Optional(
                  Type.String({
                    description: 'A link to the list of preprints that this node relates to.',
                    readOnly: true,
                  }),
                ),
                registrations: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of registrations that have been created from this node.',
                    readOnly: true,
                  }),
                ),
                root: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that is the top-level parent of the current node. If the current node is the top-level node, the root is the current node.',
                    readOnly: true,
                  }),
                ),
                template_node: Type.Optional(
                  Type.String({
                    description:
                      'A link to the node that the current node was templated from, if the current node was created from a template.',
                    readOnly: true,
                  }),
                ),
                view_only_links: Type.Optional(
                  Type.String({
                    description:
                      'A link to the list of view only links that have been created for this node.',
                    readOnly: true,
                  }),
                ),
                wikis: Type.Optional(
                  Type.String({
                    description: 'A link to the list of wiki pages for this node.',
                    readOnly: true,
                  }),
                ),
              },
              {
                description:
                  'URLs to other entities or entity collections that have a relationship to the node entity.',
                readOnly: false,
              },
            ),
          ),
          type: Type.String({
            description: 'The type identifier of the node entity (`nodes`).',
            readOnly: false,
          }),
        },
        {
          examples: [
            {
              data: {
                attributes: { category: 'software', title: 'An Excellent Project Title' },
                type: 'nodes',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/identifiers/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/institutions/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/linked_nodes/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/logs/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/preprints/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/registrations/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/view_only_links/:link_id/',
    tbValidator('param', Type.Object({ node_id: Type.String(), link_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:node_id/wikis/',
    tbValidator('param', Type.Object({ node_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
