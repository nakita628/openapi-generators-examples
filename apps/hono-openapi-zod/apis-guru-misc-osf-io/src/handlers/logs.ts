import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z
                .object({
                  attributes: z
                    .object({
                      action: z
                        .string()
                        .meta({
                          description:
                            'The type of action performed on the OSF. See actions section for full list of possible actions.',
                          readOnly: true,
                        }),
                      date: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'The date and time at which the log was created, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        }),
                      params: z
                        .object({
                          addon: z
                            .string()
                            .meta({
                              description: 'The addon associated with the connected node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          anonymous_link: z
                            .boolean()
                            .meta({
                              description: 'The view only link added to the node was anonymous.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          bucket: z
                            .string()
                            .meta({
                              description: 'The Amazon s3 bucket connected to the connected node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          citation_name: z
                            .string()
                            .meta({
                              description: 'Name of citation associated with the connected node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          contributors: z
                            .string()
                            .meta({
                              description:
                                'List of contributors on the connected node involved in the action represented by this node log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          data_set: z
                            .string()
                            .meta({
                              description: 'The dataset associated with the connected node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          destination: z
                            .string()
                            .meta({
                              description:
                                'A dictionary with information about the destination for the move of the item on the node associated with this log. Details include the path, url, addon, node_url and node_title.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          figshare_title: z
                            .string()
                            .meta({
                              description:
                                'Title of the fighshare project associated with this node log',
                              readOnly: true,
                            })
                            .exactOptional(),
                          file: z
                            .string()
                            .meta({
                              description:
                                'Dictionary with information about the file involved with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          filename: z
                            .string()
                            .meta({
                              description: 'Filename for the file associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          folder: z
                            .string()
                            .meta({
                              description: 'Folder associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          folder_name: z
                            .string()
                            .meta({
                              description: 'Name of the folder associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          forward_url: z
                            .string()
                            .meta({
                              description: 'URL that the connected node forwards to.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          github_repo: z
                            .string()
                            .meta({
                              description:
                                'The github repository involved with the action represented by this node log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          github_user: z
                            .string()
                            .meta({
                              description:
                                'The github user involved with the action represented by this node log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          identifiers: z
                            .string()
                            .meta({
                              description:
                                'Dictionary containing the DOI and ARK ID for a preprint associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          institution: z
                            .string()
                            .meta({
                              description:
                                'Dictionary containing the ID and Name of the institution associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          kind: z
                            .string()
                            .meta({
                              description: 'Kind of the object associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          license: z
                            .string()
                            .meta({
                              description: 'License for the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          old_page: z
                            .string()
                            .meta({
                              description: 'Old name of wiki page for a wiki rename log action.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          page: z
                            .string()
                            .meta({
                              description: 'Current name of wiki page for rename log action.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          page_id: z
                            .string()
                            .meta({
                              description: 'Primary key of the wiki page associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          params_node: z
                            .string()
                            .meta({
                              description: 'Node that is refered to in the params of the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          params_project: z
                            .string()
                            .meta({
                              description: 'Project that is refered to in the params of the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          path: z
                            .string()
                            .meta({
                              description: 'Path for a file associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          pointer: z
                            .string()
                            .meta({
                              description:
                                'A dictionary with information about the node that is linked to the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          preprint: z
                            .string()
                            .meta({
                              description: 'Preprint related to the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          preprint_provider: z
                            .string()
                            .meta({
                              description: 'Preprint provider for the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          previous_institution: z
                            .string()
                            .meta({
                              description:
                                'If a primary institution for the associated node is changed, this will show the previous institution.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          source: z
                            .string()
                            .meta({
                              description:
                                'A dictionary with information about the source of a move related event for a log. Details include the path, url, addon, node_url and node_title.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          study: z
                            .string()
                            .meta({
                              description: 'Dataverse study linked to the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          tag: z
                            .string()
                            .meta({
                              description: 'Tag associated with the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          tags: z
                            .string()
                            .meta({
                              description: 'Tags associated with the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          target: z
                            .string()
                            .meta({
                              description:
                                'A dictionary containing details about the target of the log. Details include the path, url, addon, node_url and node_title.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          template_node: z
                            .string()
                            .meta({
                              description:
                                'A dictionary containing information about the node that was used as a template for the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          title_new: z
                            .string()
                            .meta({
                              description: 'The new title for the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          title_original: z
                            .string()
                            .meta({
                              description: 'The original title for the associated node',
                              readOnly: true,
                            })
                            .exactOptional(),
                          updated_fields: z
                            .string()
                            .meta({
                              description:
                                'A dictionary containing all of the fields updated on the associated node.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          urls: z
                            .string()
                            .meta({
                              description:
                                'Links to access information about the file associated with this log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          version: z
                            .string()
                            .meta({
                              description: 'Version of the wiki page associated with this log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                          wiki: z
                            .string()
                            .meta({
                              description:
                                'A dictionary with information about the wiki page associated with the log.',
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'The type of action performed on the OSF. See description for full list of possible actions.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The properties of the log.', readOnly: true }),
                  id: z
                    .string()
                    .meta({ description: 'The identifier of the log.', readOnly: true }),
                  links: z
                    .object({
                      self: z
                        .url()
                        .meta({
                          description: 'A link to the detail page for the log.',
                          readOnly: true,
                        }),
                    })
                    .meta({
                      description: 'URLs to alternative representations of the log entity.',
                      readOnly: true,
                    }),
                  relationships: z
                    .object({
                      linked_node: z
                        .string()
                        .meta({
                          description: 'A relationship to the node linked to this log.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      node: z
                        .string()
                        .meta({
                          description: 'A relationship to the node associated with this log.',
                          readOnly: true,
                        }),
                      original_node: z
                        .string()
                        .meta({
                          description:
                            'A relationship to the original node that was associated with this log, in case this log was copied from a node to a fork or registration.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      template_node: z
                        .string()
                        .meta({
                          description:
                            'A relationship to the node used as a template for this log.',
                          readOnly: true,
                        })
                        .exactOptional(),
                      user: z
                        .string()
                        .meta({
                          description: 'A relationship to the user who performed the log action.',
                          readOnly: true,
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'URLs to other entities or entity collections that have a relationship to the log.',
                      readOnly: true,
                    }),
                  type: z
                    .string()
                    .meta({
                      description: 'The type identifier of the log (`logs`)',
                      readOnly: true,
                    }),
                })
                .meta({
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
          },
        },
        description: '',
      },
    },
    summary: 'Retrieve a log',
    tags: ['Logs'],
  }),
  validator('param', z.object({ log_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
