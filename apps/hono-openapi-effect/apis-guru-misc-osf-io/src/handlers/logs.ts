import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  attributes: Schema.Struct({
                    action: Schema.String.annotate({
                      description:
                        'The type of action performed on the OSF. See actions section for full list of possible actions.',
                      readOnly: true,
                    }),
                    date: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The date and time at which the log was created, as an iso8601 formatted timestamp.',
                      readOnly: true,
                    }),
                    params: Schema.optionalKey(
                      Schema.Struct({
                        addon: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The addon associated with the connected node.',
                            readOnly: true,
                          }),
                        ),
                        anonymous_link: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'The view only link added to the node was anonymous.',
                            readOnly: true,
                          }),
                        ),
                        bucket: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The Amazon s3 bucket connected to the connected node.',
                            readOnly: true,
                          }),
                        ),
                        citation_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Name of citation associated with the connected node.',
                            readOnly: true,
                          }),
                        ),
                        contributors: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'List of contributors on the connected node involved in the action represented by this node log.',
                            readOnly: true,
                          }),
                        ),
                        data_set: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The dataset associated with the connected node.',
                            readOnly: true,
                          }),
                        ),
                        destination: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary with information about the destination for the move of the item on the node associated with this log. Details include the path, url, addon, node_url and node_title.',
                            readOnly: true,
                          }),
                        ),
                        figshare_title: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Title of the fighshare project associated with this node log',
                            readOnly: true,
                          }),
                        ),
                        file: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Dictionary with information about the file involved with the log.',
                            readOnly: true,
                          }),
                        ),
                        filename: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Filename for the file associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        folder: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Folder associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        folder_name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Name of the folder associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        forward_url: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'URL that the connected node forwards to.',
                            readOnly: true,
                          }),
                        ),
                        github_repo: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The github repository involved with the action represented by this node log.',
                            readOnly: true,
                          }),
                        ),
                        github_user: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The github user involved with the action represented by this node log.',
                            readOnly: true,
                          }),
                        ),
                        identifiers: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Dictionary containing the DOI and ARK ID for a preprint associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        institution: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Dictionary containing the ID and Name of the institution associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        kind: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Kind of the object associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        license: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'License for the associated node.',
                            readOnly: true,
                          }),
                        ),
                        old_page: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Old name of wiki page for a wiki rename log action.',
                            readOnly: true,
                          }),
                        ),
                        page: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Current name of wiki page for rename log action.',
                            readOnly: true,
                          }),
                        ),
                        page_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Primary key of the wiki page associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        params_node: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Node that is refered to in the params of the log.',
                            readOnly: true,
                          }),
                        ),
                        params_project: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Project that is refered to in the params of the log.',
                            readOnly: true,
                          }),
                        ),
                        path: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Path for a file associated with the log.',
                            readOnly: true,
                          }),
                        ),
                        pointer: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary with information about the node that is linked to the associated node.',
                            readOnly: true,
                          }),
                        ),
                        preprint: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Preprint related to the associated node.',
                            readOnly: true,
                          }),
                        ),
                        preprint_provider: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Preprint provider for the associated node.',
                            readOnly: true,
                          }),
                        ),
                        previous_institution: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'If a primary institution for the associated node is changed, this will show the previous institution.',
                            readOnly: true,
                          }),
                        ),
                        source: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary with information about the source of a move related event for a log. Details include the path, url, addon, node_url and node_title.',
                            readOnly: true,
                          }),
                        ),
                        study: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Dataverse study linked to the associated node.',
                            readOnly: true,
                          }),
                        ),
                        tag: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Tag associated with the associated node.',
                            readOnly: true,
                          }),
                        ),
                        tags: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Tags associated with the associated node.',
                            readOnly: true,
                          }),
                        ),
                        target: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary containing details about the target of the log. Details include the path, url, addon, node_url and node_title.',
                            readOnly: true,
                          }),
                        ),
                        template_node: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary containing information about the node that was used as a template for the associated node.',
                            readOnly: true,
                          }),
                        ),
                        title_new: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The new title for the associated node.',
                            readOnly: true,
                          }),
                        ),
                        title_original: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The original title for the associated node',
                            readOnly: true,
                          }),
                        ),
                        updated_fields: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary containing all of the fields updated on the associated node.',
                            readOnly: true,
                          }),
                        ),
                        urls: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Links to access information about the file associated with this log.',
                            readOnly: true,
                          }),
                        ),
                        version: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Version of the wiki page associated with this log.',
                            readOnly: true,
                          }),
                        ),
                        wiki: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A dictionary with information about the wiki page associated with the log.',
                            readOnly: true,
                          }),
                        ),
                      }).annotate({
                        description:
                          'The type of action performed on the OSF. See description for full list of possible actions.',
                        readOnly: true,
                      }),
                    ),
                  }).annotate({ description: 'The properties of the log.', readOnly: true }),
                  id: Schema.String.annotate({
                    description: 'The identifier of the log.',
                    readOnly: true,
                  }),
                  links: Schema.Struct({
                    self: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ).annotate({
                      description: 'A link to the detail page for the log.',
                      readOnly: true,
                    }),
                  }).annotate({
                    description: 'URLs to alternative representations of the log entity.',
                    readOnly: true,
                  }),
                  relationships: Schema.Struct({
                    linked_node: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A relationship to the node linked to this log.',
                        readOnly: true,
                      }),
                    ),
                    node: Schema.String.annotate({
                      description: 'A relationship to the node associated with this log.',
                      readOnly: true,
                    }),
                    original_node: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'A relationship to the original node that was associated with this log, in case this log was copied from a node to a fork or registration.',
                        readOnly: true,
                      }),
                    ),
                    template_node: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A relationship to the node used as a template for this log.',
                        readOnly: true,
                      }),
                    ),
                    user: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'A relationship to the user who performed the log action.',
                        readOnly: true,
                      }),
                    ),
                  }).annotate({
                    description:
                      'URLs to other entities or entity collections that have a relationship to the log.',
                    readOnly: true,
                  }),
                  type: Schema.String.annotate({
                    description: 'The type identifier of the log (`logs`)',
                    readOnly: true,
                  }),
                }).annotate({
                  jsonSchemaExamples: [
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
