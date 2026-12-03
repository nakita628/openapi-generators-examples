import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const logsHandler = new Hono().get(
  '/logs/:log_id/',
  describeRoute({
    description:
      "Retrieves the details of a log.\nA log is permanent immutable record of a node's history. A log is created when a user performs one of many actions. See the [actions](#Logs_logs_actions) section for more details.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested log, if the request was successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
    operationId: 'logs_read',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              v.pipe(
                v.object({
                  attributes: v.pipe(
                    v.object({
                      action: v.pipe(
                        v.string(),
                        v.description(
                          'The type of action performed on the OSF. See actions section for full list of possible actions.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      date: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description(
                          'The date and time at which the log was created, as an iso8601 formatted timestamp.',
                        ),
                        v.metadata({ readOnly: true }),
                      ),
                      params: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              addon: v.pipe(
                                v.string(),
                                v.description('The addon associated with the connected node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              anonymous_link: v.pipe(
                                v.boolean(),
                                v.description(
                                  'The view only link added to the node was anonymous.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              bucket: v.pipe(
                                v.string(),
                                v.description(
                                  'The Amazon s3 bucket connected to the connected node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              citation_name: v.pipe(
                                v.string(),
                                v.description(
                                  'Name of citation associated with the connected node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              contributors: v.pipe(
                                v.string(),
                                v.description(
                                  'List of contributors on the connected node involved in the action represented by this node log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              data_set: v.pipe(
                                v.string(),
                                v.description('The dataset associated with the connected node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              destination: v.pipe(
                                v.string(),
                                v.description(
                                  'A dictionary with information about the destination for the move of the item on the node associated with this log. Details include the path, url, addon, node_url and node_title.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              figshare_title: v.pipe(
                                v.string(),
                                v.description(
                                  'Title of the fighshare project associated with this node log',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              file: v.pipe(
                                v.string(),
                                v.description(
                                  'Dictionary with information about the file involved with the log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              filename: v.pipe(
                                v.string(),
                                v.description('Filename for the file associated with the log.'),
                                v.metadata({ readOnly: true }),
                              ),
                              folder: v.pipe(
                                v.string(),
                                v.description('Folder associated with the log.'),
                                v.metadata({ readOnly: true }),
                              ),
                              folder_name: v.pipe(
                                v.string(),
                                v.description('Name of the folder associated with the log.'),
                                v.metadata({ readOnly: true }),
                              ),
                              forward_url: v.pipe(
                                v.string(),
                                v.description('URL that the connected node forwards to.'),
                                v.metadata({ readOnly: true }),
                              ),
                              github_repo: v.pipe(
                                v.string(),
                                v.description(
                                  'The github repository involved with the action represented by this node log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              github_user: v.pipe(
                                v.string(),
                                v.description(
                                  'The github user involved with the action represented by this node log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              identifiers: v.pipe(
                                v.string(),
                                v.description(
                                  'Dictionary containing the DOI and ARK ID for a preprint associated with the log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              institution: v.pipe(
                                v.string(),
                                v.description(
                                  'Dictionary containing the ID and Name of the institution associated with the log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              kind: v.pipe(
                                v.string(),
                                v.description('Kind of the object associated with the log.'),
                                v.metadata({ readOnly: true }),
                              ),
                              license: v.pipe(
                                v.string(),
                                v.description('License for the associated node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              old_page: v.pipe(
                                v.string(),
                                v.description(
                                  'Old name of wiki page for a wiki rename log action.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              page: v.pipe(
                                v.string(),
                                v.description('Current name of wiki page for rename log action.'),
                                v.metadata({ readOnly: true }),
                              ),
                              page_id: v.pipe(
                                v.string(),
                                v.description(
                                  'Primary key of the wiki page associated with the log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              params_node: v.pipe(
                                v.string(),
                                v.description('Node that is refered to in the params of the log.'),
                                v.metadata({ readOnly: true }),
                              ),
                              params_project: v.pipe(
                                v.string(),
                                v.description(
                                  'Project that is refered to in the params of the log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              path: v.pipe(
                                v.string(),
                                v.description('Path for a file associated with the log.'),
                                v.metadata({ readOnly: true }),
                              ),
                              pointer: v.pipe(
                                v.string(),
                                v.description(
                                  'A dictionary with information about the node that is linked to the associated node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              preprint: v.pipe(
                                v.string(),
                                v.description('Preprint related to the associated node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              preprint_provider: v.pipe(
                                v.string(),
                                v.description('Preprint provider for the associated node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              previous_institution: v.pipe(
                                v.string(),
                                v.description(
                                  'If a primary institution for the associated node is changed, this will show the previous institution.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              source: v.pipe(
                                v.string(),
                                v.description(
                                  'A dictionary with information about the source of a move related event for a log. Details include the path, url, addon, node_url and node_title.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              study: v.pipe(
                                v.string(),
                                v.description('Dataverse study linked to the associated node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              tag: v.pipe(
                                v.string(),
                                v.description('Tag associated with the associated node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              tags: v.pipe(
                                v.string(),
                                v.description('Tags associated with the associated node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              target: v.pipe(
                                v.string(),
                                v.description(
                                  'A dictionary containing details about the target of the log. Details include the path, url, addon, node_url and node_title.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              template_node: v.pipe(
                                v.string(),
                                v.description(
                                  'A dictionary containing information about the node that was used as a template for the associated node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              title_new: v.pipe(
                                v.string(),
                                v.description('The new title for the associated node.'),
                                v.metadata({ readOnly: true }),
                              ),
                              title_original: v.pipe(
                                v.string(),
                                v.description('The original title for the associated node'),
                                v.metadata({ readOnly: true }),
                              ),
                              updated_fields: v.pipe(
                                v.string(),
                                v.description(
                                  'A dictionary containing all of the fields updated on the associated node.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              urls: v.pipe(
                                v.string(),
                                v.description(
                                  'Links to access information about the file associated with this log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                              version: v.pipe(
                                v.string(),
                                v.description('Version of the wiki page associated with this log.'),
                                v.metadata({ readOnly: true }),
                              ),
                              wiki: v.pipe(
                                v.string(),
                                v.description(
                                  'A dictionary with information about the wiki page associated with the log.',
                                ),
                                v.metadata({ readOnly: true }),
                              ),
                            }),
                          ),
                          v.description(
                            'The type of action performed on the OSF. See description for full list of possible actions.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                    }),
                    v.description('The properties of the log.'),
                    v.metadata({ readOnly: true }),
                  ),
                  id: v.pipe(
                    v.string(),
                    v.description('The identifier of the log.'),
                    v.metadata({ readOnly: true }),
                  ),
                  links: v.pipe(
                    v.object({
                      self: v.pipe(
                        v.pipe(v.string(), v.url()),
                        v.description('A link to the detail page for the log.'),
                        v.metadata({ readOnly: true }),
                      ),
                    }),
                    v.description('URLs to alternative representations of the log entity.'),
                    v.metadata({ readOnly: true }),
                  ),
                  relationships: v.pipe(
                    v.object({
                      linked_node: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('A relationship to the node linked to this log.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      node: v.pipe(
                        v.string(),
                        v.description('A relationship to the node associated with this log.'),
                        v.metadata({ readOnly: true }),
                      ),
                      original_node: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'A relationship to the original node that was associated with this log, in case this log was copied from a node to a fork or registration.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      template_node: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'A relationship to the node used as a template for this log.',
                          ),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                      user: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('A relationship to the user who performed the log action.'),
                          v.metadata({ readOnly: true }),
                        ),
                      ),
                    }),
                    v.description(
                      'URLs to other entities or entity collections that have a relationship to the log.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type identifier of the log (`logs`)'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
                v.metadata({
                  examples: [
                    {
                      data: {
                        attributes: {
                          action: 'contributor_added',
                          date: '2012-05-31T05:50:32.083000',
                          params: {
                            contributors: [
                              {
                                active: true,
                                family_name: 'Nosek',
                                full_name: 'Brian A. Nosek',
                                given_name: 'Brian',
                                id: 'cdi38',
                                middle_names: 'A.',
                              },
                            ],
                            params_node: {
                              id: 'ezcuj',
                              title: 'Reproducibility Project: Psychology',
                            },
                          },
                        },
                        id: '4fc706a80b6e9118ef000122',
                        links: { self: 'https://api.osf.io/v2/logs/4fc706a80b6e9118ef000122/' },
                        relationships: {
                          node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          original_node: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/nodes/ezcuj/', meta: {} },
                            },
                          },
                          user: {
                            links: {
                              related: { href: 'https://api.osf.io/v2/users/jk5cv/', meta: {} },
                            },
                          },
                        },
                        type: 'logs',
                      },
                    },
                  ],
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    summary: 'Retrieve a log',
    tags: ['Logs'],
  }),
  validator('param', v.object({ log_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
