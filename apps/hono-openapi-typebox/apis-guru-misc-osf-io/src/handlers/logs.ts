import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    attributes: Type.Object(
                      {
                        action: Type.String({
                          description:
                            'The type of action performed on the OSF. See actions section for full list of possible actions.',
                          readOnly: true,
                        }),
                        date: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time at which the log was created, as an iso8601 formatted timestamp.',
                          readOnly: true,
                        }),
                        params: Type.Optional(
                          Type.Object(
                            {
                              addon: Type.Optional(
                                Type.String({
                                  description: 'The addon associated with the connected node.',
                                  readOnly: true,
                                }),
                              ),
                              anonymous_link: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'The view only link added to the node was anonymous.',
                                  readOnly: true,
                                }),
                              ),
                              bucket: Type.Optional(
                                Type.String({
                                  description:
                                    'The Amazon s3 bucket connected to the connected node.',
                                  readOnly: true,
                                }),
                              ),
                              citation_name: Type.Optional(
                                Type.String({
                                  description:
                                    'Name of citation associated with the connected node.',
                                  readOnly: true,
                                }),
                              ),
                              contributors: Type.Optional(
                                Type.String({
                                  description:
                                    'List of contributors on the connected node involved in the action represented by this node log.',
                                  readOnly: true,
                                }),
                              ),
                              data_set: Type.Optional(
                                Type.String({
                                  description: 'The dataset associated with the connected node.',
                                  readOnly: true,
                                }),
                              ),
                              destination: Type.Optional(
                                Type.String({
                                  description:
                                    'A dictionary with information about the destination for the move of the item on the node associated with this log. Details include the path, url, addon, node_url and node_title.',
                                  readOnly: true,
                                }),
                              ),
                              figshare_title: Type.Optional(
                                Type.String({
                                  description:
                                    'Title of the fighshare project associated with this node log',
                                  readOnly: true,
                                }),
                              ),
                              file: Type.Optional(
                                Type.String({
                                  description:
                                    'Dictionary with information about the file involved with the log.',
                                  readOnly: true,
                                }),
                              ),
                              filename: Type.Optional(
                                Type.String({
                                  description: 'Filename for the file associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              folder: Type.Optional(
                                Type.String({
                                  description: 'Folder associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              folder_name: Type.Optional(
                                Type.String({
                                  description: 'Name of the folder associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              forward_url: Type.Optional(
                                Type.String({
                                  description: 'URL that the connected node forwards to.',
                                  readOnly: true,
                                }),
                              ),
                              github_repo: Type.Optional(
                                Type.String({
                                  description:
                                    'The github repository involved with the action represented by this node log.',
                                  readOnly: true,
                                }),
                              ),
                              github_user: Type.Optional(
                                Type.String({
                                  description:
                                    'The github user involved with the action represented by this node log.',
                                  readOnly: true,
                                }),
                              ),
                              identifiers: Type.Optional(
                                Type.String({
                                  description:
                                    'Dictionary containing the DOI and ARK ID for a preprint associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              institution: Type.Optional(
                                Type.String({
                                  description:
                                    'Dictionary containing the ID and Name of the institution associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              kind: Type.Optional(
                                Type.String({
                                  description: 'Kind of the object associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              license: Type.Optional(
                                Type.String({
                                  description: 'License for the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              old_page: Type.Optional(
                                Type.String({
                                  description:
                                    'Old name of wiki page for a wiki rename log action.',
                                  readOnly: true,
                                }),
                              ),
                              page: Type.Optional(
                                Type.String({
                                  description: 'Current name of wiki page for rename log action.',
                                  readOnly: true,
                                }),
                              ),
                              page_id: Type.Optional(
                                Type.String({
                                  description:
                                    'Primary key of the wiki page associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              params_node: Type.Optional(
                                Type.String({
                                  description: 'Node that is refered to in the params of the log.',
                                  readOnly: true,
                                }),
                              ),
                              params_project: Type.Optional(
                                Type.String({
                                  description:
                                    'Project that is refered to in the params of the log.',
                                  readOnly: true,
                                }),
                              ),
                              path: Type.Optional(
                                Type.String({
                                  description: 'Path for a file associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                              pointer: Type.Optional(
                                Type.String({
                                  description:
                                    'A dictionary with information about the node that is linked to the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              preprint: Type.Optional(
                                Type.String({
                                  description: 'Preprint related to the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              preprint_provider: Type.Optional(
                                Type.String({
                                  description: 'Preprint provider for the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              previous_institution: Type.Optional(
                                Type.String({
                                  description:
                                    'If a primary institution for the associated node is changed, this will show the previous institution.',
                                  readOnly: true,
                                }),
                              ),
                              source: Type.Optional(
                                Type.String({
                                  description:
                                    'A dictionary with information about the source of a move related event for a log. Details include the path, url, addon, node_url and node_title.',
                                  readOnly: true,
                                }),
                              ),
                              study: Type.Optional(
                                Type.String({
                                  description: 'Dataverse study linked to the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              tag: Type.Optional(
                                Type.String({
                                  description: 'Tag associated with the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              tags: Type.Optional(
                                Type.String({
                                  description: 'Tags associated with the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              target: Type.Optional(
                                Type.String({
                                  description:
                                    'A dictionary containing details about the target of the log. Details include the path, url, addon, node_url and node_title.',
                                  readOnly: true,
                                }),
                              ),
                              template_node: Type.Optional(
                                Type.String({
                                  description:
                                    'A dictionary containing information about the node that was used as a template for the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              title_new: Type.Optional(
                                Type.String({
                                  description: 'The new title for the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              title_original: Type.Optional(
                                Type.String({
                                  description: 'The original title for the associated node',
                                  readOnly: true,
                                }),
                              ),
                              updated_fields: Type.Optional(
                                Type.String({
                                  description:
                                    'A dictionary containing all of the fields updated on the associated node.',
                                  readOnly: true,
                                }),
                              ),
                              urls: Type.Optional(
                                Type.String({
                                  description:
                                    'Links to access information about the file associated with this log.',
                                  readOnly: true,
                                }),
                              ),
                              version: Type.Optional(
                                Type.String({
                                  description: 'Version of the wiki page associated with this log.',
                                  readOnly: true,
                                }),
                              ),
                              wiki: Type.Optional(
                                Type.String({
                                  description:
                                    'A dictionary with information about the wiki page associated with the log.',
                                  readOnly: true,
                                }),
                              ),
                            },
                            {
                              description:
                                'The type of action performed on the OSF. See description for full list of possible actions.',
                              readOnly: true,
                            },
                          ),
                        ),
                      },
                      { description: 'The properties of the log.', readOnly: true },
                    ),
                    id: Type.String({ description: 'The identifier of the log.', readOnly: true }),
                    links: Type.Object(
                      {
                        self: Type.String({
                          description: 'A link to the detail page for the log.',
                          readOnly: true,
                        }),
                      },
                      {
                        description: 'URLs to alternative representations of the log entity.',
                        readOnly: true,
                      },
                    ),
                    relationships: Type.Object(
                      {
                        linked_node: Type.Optional(
                          Type.String({
                            description: 'A relationship to the node linked to this log.',
                            readOnly: true,
                          }),
                        ),
                        node: Type.String({
                          description: 'A relationship to the node associated with this log.',
                          readOnly: true,
                        }),
                        original_node: Type.Optional(
                          Type.String({
                            description:
                              'A relationship to the original node that was associated with this log, in case this log was copied from a node to a fork or registration.',
                            readOnly: true,
                          }),
                        ),
                        template_node: Type.Optional(
                          Type.String({
                            description:
                              'A relationship to the node used as a template for this log.',
                            readOnly: true,
                          }),
                        ),
                        user: Type.Optional(
                          Type.String({
                            description: 'A relationship to the user who performed the log action.',
                            readOnly: true,
                          }),
                        ),
                      },
                      {
                        description:
                          'URLs to other entities or entity collections that have a relationship to the log.',
                        readOnly: true,
                      },
                    ),
                    type: Type.String({
                      description: 'The type identifier of the log (`logs`)',
                      readOnly: true,
                    }),
                  },
                  {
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
                  },
                ),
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
  validator('param', toStandardSchemaV1(Type.Object({ log_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
