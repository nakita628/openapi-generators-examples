import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                attributes: type({
                  action: type('string').describe(
                    'The type of action performed on the OSF. See actions section for full list of possible actions.',
                  ),
                  date: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time at which the log was created, as an iso8601 formatted timestamp.',
                  ),
                  'params?': type({
                    'addon?': type('string').describe(
                      'The addon associated with the connected node.',
                    ),
                    'anonymous_link?': type('boolean').describe(
                      'The view only link added to the node was anonymous.',
                    ),
                    'bucket?': type('string').describe(
                      'The Amazon s3 bucket connected to the connected node.',
                    ),
                    'citation_name?': type('string').describe(
                      'Name of citation associated with the connected node.',
                    ),
                    'contributors?': type('string').describe(
                      'List of contributors on the connected node involved in the action represented by this node log.',
                    ),
                    'data_set?': type('string').describe(
                      'The dataset associated with the connected node.',
                    ),
                    'destination?': type('string').describe(
                      'A dictionary with information about the destination for the move of the item on the node associated with this log. Details include the path, url, addon, node_url and node_title.',
                    ),
                    'figshare_title?': type('string').describe(
                      'Title of the fighshare project associated with this node log',
                    ),
                    'file?': type('string').describe(
                      'Dictionary with information about the file involved with the log.',
                    ),
                    'filename?': type('string').describe(
                      'Filename for the file associated with the log.',
                    ),
                    'folder?': type('string').describe('Folder associated with the log.'),
                    'folder_name?': type('string').describe(
                      'Name of the folder associated with the log.',
                    ),
                    'forward_url?': type('string').describe(
                      'URL that the connected node forwards to.',
                    ),
                    'github_repo?': type('string').describe(
                      'The github repository involved with the action represented by this node log.',
                    ),
                    'github_user?': type('string').describe(
                      'The github user involved with the action represented by this node log.',
                    ),
                    'identifiers?': type('string').describe(
                      'Dictionary containing the DOI and ARK ID for a preprint associated with the log.',
                    ),
                    'institution?': type('string').describe(
                      'Dictionary containing the ID and Name of the institution associated with the log.',
                    ),
                    'kind?': type('string').describe('Kind of the object associated with the log.'),
                    'license?': type('string').describe('License for the associated node.'),
                    'old_page?': type('string').describe(
                      'Old name of wiki page for a wiki rename log action.',
                    ),
                    'page?': type('string').describe(
                      'Current name of wiki page for rename log action.',
                    ),
                    'page_id?': type('string').describe(
                      'Primary key of the wiki page associated with the log.',
                    ),
                    'params_node?': type('string').describe(
                      'Node that is refered to in the params of the log.',
                    ),
                    'params_project?': type('string').describe(
                      'Project that is refered to in the params of the log.',
                    ),
                    'path?': type('string').describe('Path for a file associated with the log.'),
                    'pointer?': type('string').describe(
                      'A dictionary with information about the node that is linked to the associated node.',
                    ),
                    'preprint?': type('string').describe(
                      'Preprint related to the associated node.',
                    ),
                    'preprint_provider?': type('string').describe(
                      'Preprint provider for the associated node.',
                    ),
                    'previous_institution?': type('string').describe(
                      'If a primary institution for the associated node is changed, this will show the previous institution.',
                    ),
                    'source?': type('string').describe(
                      'A dictionary with information about the source of a move related event for a log. Details include the path, url, addon, node_url and node_title.',
                    ),
                    'study?': type('string').describe(
                      'Dataverse study linked to the associated node.',
                    ),
                    'tag?': type('string').describe('Tag associated with the associated node.'),
                    'tags?': type('string').describe('Tags associated with the associated node.'),
                    'target?': type('string').describe(
                      'A dictionary containing details about the target of the log. Details include the path, url, addon, node_url and node_title.',
                    ),
                    'template_node?': type('string').describe(
                      'A dictionary containing information about the node that was used as a template for the associated node.',
                    ),
                    'title_new?': type('string').describe('The new title for the associated node.'),
                    'title_original?': type('string').describe(
                      'The original title for the associated node',
                    ),
                    'updated_fields?': type('string').describe(
                      'A dictionary containing all of the fields updated on the associated node.',
                    ),
                    'urls?': type('string').describe(
                      'Links to access information about the file associated with this log.',
                    ),
                    'version?': type('string').describe(
                      'Version of the wiki page associated with this log.',
                    ),
                    'wiki?': type('string').describe(
                      'A dictionary with information about the wiki page associated with the log.',
                    ),
                  }).describe(
                    'The type of action performed on the OSF. See description for full list of possible actions.',
                  ),
                }).describe('The properties of the log.'),
                id: type('string').describe('The identifier of the log.'),
                links: type({
                  self: type('string.url').describe('A link to the detail page for the log.'),
                }).describe('URLs to alternative representations of the log entity.'),
                relationships: type({
                  'linked_node?': type('string').describe(
                    'A relationship to the node linked to this log.',
                  ),
                  node: type('string').describe(
                    'A relationship to the node associated with this log.',
                  ),
                  'original_node?': type('string').describe(
                    'A relationship to the original node that was associated with this log, in case this log was copied from a node to a fork or registration.',
                  ),
                  'template_node?': type('string').describe(
                    'A relationship to the node used as a template for this log.',
                  ),
                  'user?': type('string').describe(
                    'A relationship to the user who performed the log action.',
                  ),
                }).describe(
                  'URLs to other entities or entity collections that have a relationship to the log.',
                ),
                type: type('string').describe('The type identifier of the log (`logs`)'),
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
  validator('param', type({ log_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
